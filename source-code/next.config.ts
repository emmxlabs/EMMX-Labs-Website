import type { NextConfig } from "next";
// "export" writes a plain static site to /out, which runs on any host.
const c: NextConfig = { output: "export", devIndicators: false, outputFileTracingRoot: __dirname, poweredByHeader: false };
export default c;
