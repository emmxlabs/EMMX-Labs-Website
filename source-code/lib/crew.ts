import * as THREE from "three";

/**
 * The agents. One body, traced from the EMMX mark: an arch that stands on two feet and has eyes.
 * They breathe, blink, look at the pointer, walk, jump, and carry or pass real things (app icons, documents).
 */
const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
// deep fold, body, left light, right light
export const palette = {
  green: ["#00693f", "#12a35a", "#c4f25a", "#8ff0a8"],
  orange: ["#b8430a", "#ee7a26", "#ffd27a", "#ffb98f"],
  yellow: ["#a96a00", "#e8ac12", "#fff08a", "#ffe08a"],
  teal: ["#00655f", "#12a798", "#8ff5c8", "#86f0ee"],
  purple: ["#4a23a3", "#8656dd", "#e0b8ff", "#b9b4ff"],
  cyan: ["#00618e", "#16a4cf", "#8cf0ee", "#a0e2ff"],
  blue: ["#1438a8", "#3a74ee", "#9fd6ff", "#a9bdff"],
  pink: ["#a3104f", "#e94a86", "#ffc0cf", "#ffb0e0"],
  coral: ["#a81f22", "#ea5448", "#ffc59a", "#ffb0b4"],
  lime: ["#4a7300", "#8cc414", "#f0ff9a", "#d2ff9a"],
  indigo: ["#1c1f6e", "#4a4fc4", "#b8c4ff", "#cdb6ff"],
} as const;
export type Tint = keyof typeof palette;

const SAMPLES = 12;
const bez = `
vec3 bz(float t){ float s=1.-t; return s*s*s*uL + 3.*s*s*t*uC1 + 3.*s*t*t*uC2 + t*t*t*uR; }
vec3 dbz(float t){ float s=1.-t; return 3.*(s*s*(uC1-uL) + 2.*s*t*(uC2-uC1) + t*t*(uR-uC2)); }`;
const bodyVert = /* glsl */ `
precision highp float;
uniform vec3 uL, uR, uC1, uC2; uniform float uRad;
attribute vec3 aRing; // t, cap angle, theta
varying vec3 vN; varying vec3 vV; varying float vAo; varying vec3 vP; varying float vF;
${bez}
void main(){
  float t = aRing.x;
  vec3 P = bz(t), T = normalize(dbz(t));
  vec3 pn = normalize(cross(uR-uL, (uC1+uC2)*.5-uL));
  vec3 A = normalize(cross(pn,T)), B = cross(T,A);
  vec3 n = (cos(aRing.z)*A + sin(aRing.z)*B)*cos(aRing.y) + T*sin(aRing.y);
  float r = uRad*(1. + .10*pow(abs(2.*t-1.),2.));
  vec3 p = P + n*r;
  float occ = 0.;
  for(int k=0;k<${SAMPLES};k++){
    vec3 d = bz((float(k)+.5)/${SAMPLES}.) - p; float d2 = max(dot(d,d),.0001);
    occ += max(0., dot(n,d)/sqrt(d2))*min(1., uRad*uRad/d2);
  }
  occ += max(0.,-n.y)*.9*exp(-max(p.y,0.)*1.6);
  vAo = exp(-occ*.62); vP = p - bz(.5); vF = n.z;
  vN = normalMatrix*n; vec4 mv = modelViewMatrix*vec4(p,1.); vV = -mv.xyz; gl_Position = projectionMatrix*mv;
}`;
const bodyFrag = /* glsl */ `
precision highp float;
uniform vec3 uDeep, uMid, uHi, uHi2; uniform vec4 uEye; uniform float uRad, uOpen;
varying vec3 vN; varying vec3 vV; varying float vAo; varying vec3 vP; varying float vF;
float box(vec2 q, vec2 b){ float r=min(b.x,b.y); vec2 d=abs(q)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){
  vec3 n = normalize(vN), v = normalize(vV);
  float nv = clamp(dot(n,v),0.,1.), rim = 1.-nv, side = n.x*.5+.5;
  vec3 c = mix(mix(uDeep,uMid,.45), uMid, smoothstep(-.8,.7,n.y));
  c = mix(c, mix(uMid,uHi,.28), smoothstep(.06,.4,rim)*.9);
  c = mix(c, mix(uHi,uHi2,smoothstep(.4,.85,side)), smoothstep(.26,.66,rim)*.92);
  float l1 = clamp(dot(n, normalize(vec3(-.62,.62,.42))),0.,1.), l2 = clamp(dot(n, normalize(vec3(.8,.42,.36))),0.,1.);
  c = mix(c, uHi, pow(l1,2.6)*.66);
  c = mix(c, uHi2, pow(l2,3.2)*.5);
  c = mix(c, uMid*.94, smoothstep(.72,1.,rim)*.8);
  vec3 h = normalize(v + normalize(vec3(-.35,.9,.7))); float sp = clamp(dot(n,h),0.,1.);
  c += (pow(sp,170.)*.5 + pow(sp,24.)*.12);
  float ao = smoothstep(.08,.94,vAo);
  c = mix(c*c*uDeep*.75 + uDeep*.22, c, ao);
  // eyes, drawn on the surface so they stay crisp at any size
  vec2 q = vP.xy - uEye.xy;
  float open = max(uOpen,.07);
  vec2 e = vec2(abs(q.x)-uEye.z, q.y);
  float d = box(e, vec2(.082,.172*open)); float w = fwidth(d);
  float eye = (1.-smoothstep(-w,w,d))*step(0.,vF);
  vec2 g = q - vec2(q.x>0. ? uEye.z+.02 : -uEye.z+.02, .092*open);
  float dot1 = 1.-smoothstep(.026-w,.026+w,length(g));
  c = mix(c, vec3(.035,.05,.045), eye); c = mix(c, vec3(1.), dot1*eye*smoothstep(.5,.9,uOpen));
  gl_FragColor = vec4(c,1.);
}`;

let bodyGeo: THREE.BufferGeometry | null = null;
function body() {
  if (bodyGeo) return bodyGeo;
  const RAD = 48, RINGS = 64, CAP = 12, rings: [number, number][] = [];
  for (let i = 0; i < CAP; i++) rings.push([0, -Math.PI / 2 + (i / CAP) * (Math.PI / 2)]);
  for (let i = 0; i <= RINGS; i++) rings.push([i / RINGS, 0]);
  for (let i = 1; i <= CAP; i++) rings.push([1, (i / CAP) * (Math.PI / 2)]);
  const v: number[] = [], idx: number[] = [], R = RAD + 1;
  rings.forEach(([t, cap], r) => {
    for (let j = 0; j < R; j++) v.push(t, cap, -Math.PI / 2 + (j / RAD) * Math.PI * 2);
    if (r < rings.length - 1) for (let j = 0; j < RAD; j++) { const o = r * R + j; idx.push(o, o + 1, o + R, o + 1, o + 1 + R, o + R); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("aRing", new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(v.length), 3));
  g.setIndex(idx); return (bodyGeo = g);
}

// a value that is not a number (a point projected before the camera is placed) must never reach the eyes
const clamp = (x: number, a = 0, b = 1) => (Number.isNaN(x) ? 0 : Math.min(b, Math.max(a, x)));
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
const RAD0 = 0.43;

export class Agent {
  mesh: THREE.Mesh; u: Record<string, THREE.IUniform>;
  x = 0; z = 0; y = 0; ground = 0; vy = 0; yaw = -0.34; scale = 1; shade = true;
  goal: number | null = null; speed = 3.4; v = 0;
  lookX = 0; lookY = 0; asleep = false;
  private phase = Math.random(); private s = 0; private sv = 0; private blink = 1 + Math.random() * 4; private open = 1; private seed = Math.random() * 9; private gx = 0; private gy = 0;
  feet = [new THREE.Vector3(), new THREE.Vector3()]; top = 2.2;
  constructor(public tint: Tint, x = 0, z = 0) {
    const p = palette[tint].map(hex); this.x = x; this.z = z;
    this.u = { uL: { value: new THREE.Vector3() }, uR: { value: new THREE.Vector3() }, uC1: { value: new THREE.Vector3() }, uC2: { value: new THREE.Vector3() }, uRad: { value: RAD0 }, uEye: { value: new THREE.Vector4(0, 1, 0.19, 0) }, uOpen: { value: 1 }, uDeep: { value: p[0] }, uMid: { value: p[1] }, uHi: { value: p[2] }, uHi2: { value: p[3] } };
    this.mesh = new THREE.Mesh(body(), new THREE.ShaderMaterial({ vertexShader: bodyVert, fragmentShader: bodyFrag, uniforms: this.u, side: THREE.DoubleSide }));
    this.mesh.frustumCulled = false;
  }
  get grounded() { return this.y <= this.ground + 0.001; }
  jump(v = 6) { if (this.grounded) { this.vy = v; this.sv = -3; this.y = this.ground + 0.002; } }
  nudge(v = 3) { this.sv += v; }
  shut() { this.blink = 0; }
  update(dt: number, clock: number) {
    if (this.goal !== null) {
      const d = this.goal - this.x, want = Math.sign(d) * Math.min(this.speed, Math.abs(d) * 3.2);
      this.v = damp(this.v, want, 9, dt);
      if (Math.abs(d) < 0.015) { this.goal = null; this.v = 0; }
    } else if (Math.abs(this.v) < 0.01) this.v = 0;
    this.x += this.v * dt;
    if (!this.grounded || this.vy > 0) {
      this.vy -= 21 * dt; this.y += this.vy * dt;
      if (this.y <= this.ground) { this.sv += clamp(-this.vy * 0.55, 0, 5); this.y = this.ground; this.vy = 0; }
    } else this.y = this.ground;
    this.sv += (-this.s * 190 - this.sv * 13) * dt; this.s = clamp(this.s + this.sv * dt, -0.22, 0.3);
    const amp = clamp(Math.abs(this.v) / 1.1), dir = Math.sign(this.v) || 1, a = (0.24 + 0.045 * Math.abs(this.v)) * amp;
    if (amp > 0.02) this.phase += (Math.abs(this.v) / Math.max(4 * a, 0.3)) * dt;
    const step = (o: number) => { const f = (((this.phase + o) % 1) + 1) % 1; if (f < 0.5) return [a * (1 - 4 * f), 0]; const k = (f - 0.5) * 2, e = k * k * (3 - 2 * k); return [a * (2 * e - 1), Math.sin(k * Math.PI) * 0.3 * amp]; };
    const [lx, ly] = step(0), [rx, ry] = step(0.5);
    const air = this.grounded ? 0 : 1, sq = this.s + Math.sin(clock * 2.1 + this.seed) * 0.012, spread = 0.76 * (1 + sq * 0.35) - air * 0.1;
    const bob = Math.abs(Math.sin(this.phase * Math.PI * 2)) * 0.07 * amp, h = 1.98 * (1 - sq) + bob, lean = dir * amp * 0.17, r = RAD0 * (1 + sq * 0.14);
    const { uL, uR, uC1, uC2 } = this.u;
    uL.value.set(-spread + lx * dir, r + ly, -0.12); uR.value.set(spread + rx * dir, r + ry, 0.12);
    uC1.value.set(-0.36 + lean, r + h, -0.05); uC2.value.set(0.36 + lean, r + h, 0.05); this.u.uRad.value = r;
    this.top = r + h * 0.75 + r;
    // eyes
    this.blink -= dt; if (this.blink < -0.13) this.blink = 1.6 + Math.random() * 4.2;
    this.open = damp(this.open, this.asleep || this.blink < 0 ? 0 : 1, this.blink < 0 ? 46 : 26, dt); this.u.uOpen.value = this.open;
    this.gx = damp(this.gx, clamp(this.lookX, -1, 1), 7, dt); this.gy = damp(this.gy, clamp(this.lookY, -1, 1), 7, dt);
    this.u.uEye.value.set(-0.03 + this.gx * 0.075, 0.03 + this.gy * 0.06, 0.18, 0);
    this.mesh.position.set(this.x, this.y, this.z); this.mesh.rotation.y = this.yaw; this.mesh.scale.setScalar(this.scale);
    const c = Math.cos(this.yaw), sn = Math.sin(this.yaw);
    [uL.value, uR.value].forEach((f: THREE.Vector3, i) => this.feet[i].set(this.x + (f.x * c + f.z * sn) * this.scale, this.y - this.ground + (f.y - r) * this.scale, this.z + (-f.x * sn + f.z * c) * this.scale));
  }
  head(out: THREE.Vector3, extra = 0) { const lean = (this.u.uC1.value.x + this.u.uC2.value.x) * 0.375; return out.set(this.x + lean * this.scale, this.y + (this.top + extra) * this.scale, this.z); }
}

// ---- things they carry -------------------------------------------------------------------------------------------
const propVert = `varying vec3 vN; varying vec3 vL; varying vec3 vP; void main(){ vN=normalMatrix*normal; vL=normal; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const propFrag = `precision highp float; uniform sampler2D uMap; uniform vec2 uSize; uniform vec3 uBase; uniform float uHas; varying vec3 vN; varying vec3 vL; varying vec3 vP;
void main(){ vec3 n=normalize(vN); float l=clamp(dot(n,normalize(vec3(-.4,.75,.55))),0.,1.);
 vec3 c=uBase*mix(vec3(.70,.80,.77),vec3(1.02),smoothstep(0.,.75,l));
 float f=smoothstep(.93,.99,vL.z)*uHas; vec4 t=texture2D(uMap, vP.xy/uSize+.5); c=mix(c, mix(c,t.rgb*mix(.93,1.,l),t.a), f);
 gl_FragColor=vec4(c,1.); }`;
export function slab(w: number, h: number, d: number, r: number, map: THREE.Texture | null, base = "#ffffff") {
  const b = Math.min(0.07, d * 0.3), W = w / 2 - b, H = h / 2 - b, R = Math.max(0.02, Math.min(r, W, H)), s = new THREE.Shape();
  s.moveTo(-W + R, -H); s.lineTo(W - R, -H); s.quadraticCurveTo(W, -H, W, -H + R); s.lineTo(W, H - R); s.quadraticCurveTo(W, H, W - R, H); s.lineTo(-W + R, H); s.quadraticCurveTo(-W, H, -W, H - R); s.lineTo(-W, -H + R); s.quadraticCurveTo(-W, -H, -W + R, -H);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 6, curveSegments: 14 }); g.translate(0, 0, -(d - 2 * b) / 2);
  return new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: propVert, fragmentShader: propFrag, uniforms: { uMap: { value: map }, uSize: { value: new THREE.Vector2(w, h) }, uBase: { value: hex(base) }, uHas: { value: map ? 1 : 0 } } }));
}
export function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d")!; draw(c);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; return t;
}
const icons = new Map<string, THREE.CanvasTexture>();
export function icon(name: string) {
  let t = icons.get(name); if (t) return t;
  t = paint(256, 256, () => {}); icons.set(name, t);
  const im = new Image(); im.onload = () => { const c = (t!.image as HTMLCanvasElement).getContext("2d")!; const r = (im.naturalWidth || 1) / (im.naturalHeight || 1), w = r >= 1 ? 150 : 150 * r, h = r >= 1 ? 150 / r : 150; c.drawImage(im, 128 - w / 2, 128 - h / 2, w, h); t!.needsUpdate = true; };
  im.src = `/apps/${name}.svg`; return t;
}

export class Prop {
  pos = new THREE.Vector3(); owner: Agent | null = null; shown = 1; height: number;
  private from = new THREE.Vector3(); private t = 1; private dur = 0.85; private arc = 1.7; private to = new THREE.Vector3(); private free: THREE.Vector3 | null = null; private turns = 1; private dir = 1;
  onLand: (() => void) | null = null;
  constructor(public mesh: THREE.Mesh, h = 0.92) { this.height = h; }
  get flying() { return this.t < 1; }
  give(a: Agent, arc = 1.7, dur = 0.85) { this.from.copy(this.pos); this.dir = Math.sign(a.x - this.pos.x) || 1; this.owner?.nudge(-2); this.owner = a; this.free = null; this.t = 0; this.arc = arc; this.dur = dur; this.turns = 1; }
  hold(a: Agent) { this.owner = a; this.free = null; this.t = 1; }
  send(p: THREE.Vector3, dur = 0.7) { this.from.copy(this.pos); this.owner = null; this.free = p; this.t = 0; this.arc = 0.6; this.dur = dur; this.turns = 0; }
  update(dt: number, clock: number) {
    const was = this.t; this.t = Math.min(1, this.t + dt / this.dur);
    if (this.owner) this.owner.head(this.to, this.height / 2 - 0.05); else if (this.free) this.to.copy(this.free);
    const k = this.t, e = k * k * (3 - 2 * k);
    this.pos.lerpVectors(this.from, this.to, this.t < 1 ? e : 1); this.pos.y += Math.sin(Math.PI * k) * this.arc * (this.t < 1 ? 1 : 0);
    if (was < 1 && this.t >= 1) { this.owner?.nudge(3.2); this.onLand?.(); }
    this.mesh.position.copy(this.pos); this.mesh.scale.setScalar(this.shown);
    this.mesh.rotation.set(0, -0.2 + (this.t < 1 ? e * Math.PI * 2 * this.turns : 0), this.owner && this.t >= 1 ? Math.sin(clock * 2.4 + this.from.x) * 0.035 - this.owner.v * 0.035 : -this.dir * Math.sin(Math.PI * k) * 0.3);
  }
}

const SH = 40;
class Floor {
  s = Array.from({ length: SH }, () => new THREE.Vector4()); c = Array.from({ length: SH }, () => new THREE.Vector3()); n = { value: 0 }; ring = { value: new THREE.Vector4() }; rect = { value: new THREE.Vector4(0, 0, 1, 1) };
  mesh = new THREE.Mesh(new THREE.PlaneGeometry(60, 30).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uS: { value: this.s }, uC: { value: this.c }, uN: this.n, uRing: this.ring, uRect: this.rect },
    vertexShader: `varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `precision highp float; varying vec2 vP; uniform vec4 uS[${SH}]; uniform vec3 uC[${SH}]; uniform int uN; uniform vec4 uRing; uniform vec4 uRect;
    void main(){ float k=1., w=.0001; vec3 c=vec3(0.);
      for(int i=0;i<${SH};i++){ if(i>=uN) break; vec2 d=vP-uS[i].xy; d.y*=1.25; float a=uS[i].w*exp(-dot(d,d)/(uS[i].z*uS[i].z)); k*=1.-a; c+=uC[i]*a; w+=a; }
      float al=1.-k; c/=w;
      if(uRing.x>0.){ float r=length(vP), e=fwidth(r); float l=1.-smoothstep(.035,.035+e*1.5,abs(r-uRing.x)); float an=atan(vP.y,vP.x); float tr=fract((uRing.y-an)/6.2831853); float g=l*mix(.16,1.,pow(1.-tr,3.)); c=mix(c,vec3(.10,.62,.34),g); al=max(al,g); }
      vec2 e2=(gl_FragCoord.xy-uRect.xy)/uRect.zw; vec2 ed=smoothstep(vec2(0.),vec2(.14),e2)*smoothstep(vec2(0.),vec2(.14),1.-e2); al*=ed.x*ed.y;
      float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c, clamp(al+(n-.5)/220.*step(.003,al),0.,1.)); }`,
  }));
  fill(agents: Agent[], y = 0) {
    let i = 0; this.mesh.position.y = y;
    for (const a of agents) {
      if (!a.shade || Math.abs(a.ground - y) > 0.01) continue; const s = a.scale, up = clamp(1 - (a.y - a.ground) * 0.28, 0.15), col = palette[a.tint][0];
      const add = (x: number, z: number, r: number, al: number) => { if (i < SH) { this.s[i].set(x, z, r, al); this.c[i].copy(hex(col)).multiplyScalar(0.62); i++; } };
      add(a.x + 0.25 * s, a.z + 0.1, 1.45 * s, 0.17 * up);
      for (const f of a.feet) add(f.x, f.z + 0.04, 0.5 * s, 0.5 * clamp(1 - f.y * 1.5, 0.08) * up);
    }
    this.n.value = i;
  }
}

// ---- scenes ------------------------------------------------------------------------------------------------------
export type Ctx = { dt: number; clock: number; p: number; w: number; h: number; phone: boolean; el: HTMLElement };
export abstract class View {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(20, 1, 1, 200); agents: Agent[] = []; props: Prop[] = []; floor = new Floor(); age = 0;
  constructor() { this.floor.mesh.renderOrder = -1; this.scene.add(this.floor.mesh); }
  add(a: Agent) { this.agents.push(a); this.scene.add(a.mesh); return a; }
  prop(m: THREE.Mesh, h?: number) { const p = new Prop(m, h); this.props.push(p); this.scene.add(m); return p; }
  tile(name: string, s = 0.92) { return this.prop(slab(s, s, 0.24, 0.25 * s, icon(name)), s); }
  /** Fit a world window (w by h, centred at cx, cy) inside the element. */
  frame(c: Ctx, w: number, h: number, cy: number, tilt: number, cx = 0) {
    const asp = c.w / c.h, vh = Math.max(h, w / asp), d = vh / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    this.camera.aspect = asp; this.camera.position.set(cx, cy + Math.sin(tilt) * d, Math.cos(tilt) * d); this.camera.lookAt(cx, cy, 0); this.camera.updateProjectionMatrix(); this.camera.updateMatrixWorld();
    return { vw: vh * asp, vh };
  }
  abstract step(c: Ctx): void;
  floorY = 0;
  update(c: Ctx) { this.age += c.dt; this.step(c); for (const a of this.agents) a.update(c.dt, c.clock); for (const p of this.props) p.update(c.dt, c.clock); this.floor.fill(this.agents, this.floorY); }
}

/** Opening: the first agent wakes up, and four more walk in to share the work. No two are alike. */
export class Hero extends View {
  first = this.add(new Agent("green", 0, 0.1)); others: [Agent, number][] = []; line: Agent[]; next = 4.6;
  constructor() {
    super(); this.first.asleep = true;
    const seat = (t: Tint, x: number, z: number) => { const a = this.add(new Agent(t, x + Math.sign(x) * 11, z)); a.speed = 6.2; this.others.push([a, x]); return a; };
    const pink = seat("pink", -6.1, -0.5), cyan = seat("cyan", -3.05, 0), orange = seat("orange", 3.05, 0), purple = seat("purple", 6.1, -0.5);
    this.line = [pink, cyan, this.first, orange, purple];
    ([["gmail", cyan], ["slack", orange], ["github", purple]] as const).forEach(([n, a]) => this.tile(n).hold(a));
  }
  step(c: Ctx) {
    this.frame(c, c.phone ? 9 : 15, c.phone ? 5.6 : 5, c.phone ? 1.95 : 1.9, 0.15);
    const t = this.age, at = (s: number) => t > s && t - c.dt <= s;
    if (t > 0.8 && this.first.asleep) { this.first.asleep = false; this.first.jump(5.4); }
    this.others.forEach(([a, x], i) => { if (at(1 + (i % 2) * 0.25)) a.goal = x; });
    if (t > this.next) {
      this.next = t + 2.4; const L = this.line, held = this.props.filter((p) => !p.flying);
      const moves = held.flatMap((p) => { const i = L.indexOf(p.owner!); return [i - 1, i + 1].filter((j) => L[j] && !this.props.some((q) => q.owner === L[j])).map((j) => [p, L[j]] as const); });
      const m = moves[Math.floor(Math.random() * moves.length)]; if (m) m[0].give(m[1], 0.7, 0.95);
    }
  }
}

const label = (text: string, w: number, h: number) => paint(512, Math.round((512 * h) / w), (c) => { c.fillStyle = "#0a2a1c"; c.font = '540 92px "Funnel Display Variable", sans-serif'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 256, 108); });
/** The mind grows: one agent climbs through its first year. It gets bigger on every step, and the model it carries is swapped on the way. */
export class Mind extends View {
  me = this.add(new Agent("green")); steps: { m: THREE.Mesh; h: number; on: number }[]; tiles: Prop[]; k = -1; rise: number | null = null; held = -1; W = 2.12; H = 0.86;
  constructor(labels: string[]) {
    super(); this.me.speed = 5; this.me.scale = 0.6; this.me.x = this.at(0); this.me.ground = this.me.y = this.H;
    this.steps = labels.map((l, i) => { const h = this.H * (i + 1), m = slab(this.W - 0.06, h, 2, 0.16, label(l, this.W, h), "#ffffff"); m.position.set(this.at(i), h / 2, 0); this.scene.add(m); return { m, h, on: 0 }; });
    this.tiles = ["claude", "gemini"].map((n) => { const p = this.tile(n, 1); p.pos.set(9, 7, 0); p.send(new THREE.Vector3(9, 7, 0), 0.01); return p; });
  }
  at(i: number) { return (i - 1.5) * this.W; }
  step(c: Ctx) {
    this.frame(c, 9.1, 8.2, c.phone ? 3.1 : 2.75, 0.12);
    const k = Math.min(this.steps.length - 1, Math.floor(c.p * 4.4)), a = this.me;
    if (k !== this.k) {
      const to = this.steps[k].h, up = k > this.k && this.k >= 0;
      if (up) { a.jump(Math.sqrt(42 * (to - a.ground + 0.55))); this.rise = to; } else { a.ground = to; this.rise = null; }
      a.goal = this.at(k); this.k = k; c.el.closest("section")?.setAttribute("data-step", String(k));
      const t = k < 2 ? 0 : 1; if (t !== this.held) { if (this.held >= 0) this.tiles[this.held].send(new THREE.Vector3(t ? -9 : 9, 8, 0)); this.tiles[t].give(a, 0.5, 0.9); this.held = t; }
    }
    if (this.rise !== null && a.y > this.rise) { a.ground = this.rise; this.rise = null; }
    a.scale = damp(a.scale, 0.6 + k * 0.13, 5, c.dt);
    this.steps.forEach((s, i) => { s.on = damp(s.on, i <= k ? 1 : 0, 6, c.dt); (s.m.material as THREE.ShaderMaterial).uniforms.uBase.value.lerpVectors(PALE, LIT[i % 4], s.on); });
  }
}
const PALE = hex("#f7fcf3"), LIT = ["#e6f8bd", "#cdf19a", "#a6e88f", "#7fdc92"].map(hex);

const doc = (level: number) => paint(300, 390, (c) => {
  const bar = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); };
  if (level === 0) { [70, 118, 166, 214, 262].forEach((y, i) => bar(46, y, [150, 206, 120, 190, 80][i], 13, "#c3d0c8")); return; }
  bar(46, 54, level > 1 ? 180 : 140, 24, "#0a2a1c");
  [104, 134].forEach((y, i) => bar(46, y, [208, 170][i], 12, "#a9bdb1"));
  if (level === 1) { [180, 210, 240, 290, 320].forEach((y, i) => bar(46, y, [208, 190, 120, 200, 150][i], 12, "#a9bdb1")); bar(46, 236, 70, 20, "#ffd27a"); return; }
  [60, 96, 78, 130].forEach((h, i) => { c.fillStyle = ["#8ff0a8", "#4fce7c", "#12a35a", "#00693f"][i]; c.beginPath(); c.roundRect(50 + i * 52, 316 - h, 38, h, 9); c.fill(); });
  if (level === 3) { c.fillStyle = "#12a35a"; c.beginPath(); c.arc(240, 66, 27, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(228, 67); c.lineTo(237, 76); c.lineTo(253, 57); c.stroke(); }
});
/** Each round starts from the last one: a page goes round the team and comes back better. */
export class Loop extends View {
  ring = (["cyan", "orange", "green"] as Tint[]).map((t) => this.add(new Agent(t))); pages = [0, 1, 2, 3].map(doc); page: Prop; at = 0; level = 0; next = 1.2; shown = -1; R = 3.05;
  constructor() { super(); this.page = this.prop(slab(1.12, 1.45, 0.16, 0.12, this.pages[0]), 1.45); this.page.hold(this.ring[0]); this.page.onLand = () => { this.level = (this.level + 1) % 4; (this.page.mesh.material as THREE.ShaderMaterial).uniforms.uMap.value = this.pages[this.level]; }; }
  step(c: Ctx) {
    this.frame(c, 9, 7.6, 1.75, 0.42);
    const rot = -c.p * 1.5 + 0.5;
    this.ring.forEach((a, i) => { const g = rot + (i / this.ring.length) * Math.PI * 2; a.x = Math.cos(g) * this.R; a.z = Math.sin(g) * this.R; a.yaw = -0.3; const h = this.ring[this.at]; if (a !== h) { a.lookX = clamp((h.x - a.x) * 0.5, -1, 1); a.lookY = 0.3; } });
    const target = rot + (this.at / this.ring.length) * Math.PI * 2; this.floor.ring.value.set(this.R, target, 0, 0);
    if (this.age > this.next) { this.next = this.age + 1.9; this.at = (this.at + 1) % this.ring.length; this.page.give(this.ring[this.at], 1.5, 0.9); }
    if (this.shown !== this.at) { this.shown = this.at; c.el.closest("section")?.setAttribute("data-step", String(this.at)); }
  }
}

/** The first teammate, alone, for the last word. */
export class Finale extends View {
  me = this.add(new Agent("green", -9)); next = 4;
  constructor() { super(); this.me.speed = 5; }
  step(c: Ctx) { this.frame(c, 4, 3.5, 1.38, 0.15); if (this.age - c.dt <= 0.3) this.me.goal = 0; if (this.age > this.next) { this.next = this.age + 3.4; this.me.jump(4.2); } }
}

/** Agents standing in a real photograph. Seats are given as fractions of the picture. */
export type Seat = { tint: Tint; x: number; y: number; size: number; tool?: string; pace?: [number, number]; shade?: boolean };
export class Photo extends View {
  walkers: { a: Agent; lo: number; hi: number }[] = []; next = 3; wait = 0;
  constructor(public seats: Seat[]) { super(); seats.forEach((s) => { const a = this.add(new Agent(s.tint)); a.shade = s.shade !== false; if (s.tool) this.tile(s.tool).hold(a); }); }
  step(c: Ctx) {
    const { vw, vh } = this.frame(c, 1, 10, 0, 0.1);
    this.seats.forEach((s, i) => {
      const a = this.agents[i], first = this.age <= c.dt + 1e-6; a.scale = (s.size * vh) / 2.2; a.ground = (0.5 - s.y) * vh; if (a.shade) this.floorY = a.ground;
      if (first) a.y = a.ground;
      if (s.pace) { const lo = (s.pace[0] - 0.5) * vw, hi = (s.pace[1] - 0.5) * vw; if (first) a.x = lo; a.speed = 0.9; if (a.goal === null && a.v === 0) { this.wait += c.dt; if (this.wait > 2.4) { this.wait = 0; a.goal = Math.abs(a.x - lo) < Math.abs(a.x - hi) ? hi : lo; } } a.x = clamp(a.x, lo, hi); }
      else a.x = (s.x - 0.5) * vw;
    });
    if (this.age > this.next) { this.next = this.age + 2.6; this.agents[Math.floor(Math.random() * this.agents.length)].jump(4.4); }
  }
}
export { clamp };
