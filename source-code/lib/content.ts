import type { Tint } from "./crew";

/** All visible copy and links live here. Product facts come from the current EMMX site and app. */
export const links = {
  windows: "https://github.com/emmxlabs/EMMX-releases/releases/latest/download/EMMX-setup.exe",
  releases: "https://github.com/emmxlabs/EMMX-releases/releases",
  github: "https://github.com/emmxlabs",
  login: "https://xlabsfront.strtesting.com/login",
  license: "https://xlabsfront.strtesting.com/LICENSE.txt",
};
export const site = {
  name: "EMMX Labs",
  title: "EMMX Labs | The seed of infinite intelligence",
  description: "EMMX Labs builds AI teammates that run on your own computer. Give them real work and they come back with it finished.",
};
export const nav = [
  { label: "The mind", href: "#mind" },
  { label: "EMMX", href: "#emmx" },
  { label: "Agents", href: "#agents" },
  { label: "Abilities", href: "#abilities" },
  { label: "Questions", href: "#questions" },
];
export const hero = {
  title: ["The seed of", "infinite intelligence"],
  body: "EMMX Labs builds AI teammates that live on your computer. Give them real work and they come back with it finished.",
  primary: "Download for Windows", secondary: "Watch it grow",
};

/** The EMMX app, shown with the real agents of the team. The conversations are samples. */
export type Mate = { name: string; tint: Tint; line: string; you: string; reply: string };
export const team = {
  title: "Meet EMMX",
  body: "One desktop app where a team of AI agents works together, powered by the AI plans you already pay for.",
  note: "Product preview with sample data",
};
export const lead: Mate = { name: "Chief of Staff", tint: "orange", line: "Morning brief is ready", you: "What needs me today?", reply: "Two things. The ProxPlay page is waiting for your go ahead, and the HR agent has a draft for you to read." };
export const groups: { name: string; mates: Mate[] }[] = [
  { name: "Labs", mates: [
    { name: "MidEarth Agent", tint: "green", line: "World notes updated", you: "Where did we stop?", reply: "At the river map. I kept your notes and drew two routes for you to compare." },
    { name: "Neuralease Agent", tint: "indigo", line: "Comparing two models", you: "Which small model did better?", reply: "The second one, on the same sample tasks. The full comparison is in the workspace." },
    { name: "PREDIQON Agent", tint: "coral", line: "Dashboard polish", you: "Make the dashboard easier to read.", reply: "Done. Larger numbers, fewer lines, and one clear colour for each status." },
  ] },
  { name: "ProxPlay", mates: [
    { name: "ProxPlay Game Designer", tint: "yellow", line: "Level map, version three", you: "Make level two easier to start.", reply: "Done. The first jump is shorter and the hint appears sooner. ProxPlay QA Tester is playing it now." },
    { name: "ProxPlay QA Tester", tint: "teal", line: "Checking every screen size", you: "Is the new page safe to launch?", reply: "Yes. I checked it on phone, tablet and desktop, and every button works." },
    { name: "Deployment Agent", tint: "purple", line: "Ready when you are", you: "What is waiting to go live?", reply: "One page, tested and ready. I will not publish it until you say go." },
  ] },
  { name: "Infrastructure", mates: [
    { name: "Website Development Agent", tint: "cyan", line: "Building a launch page", you: "", reply: "" },
    { name: "Dashboard Building Agent", tint: "blue", line: "New weekly view", you: "Show me the week on one page.", reply: "It is ready. Three numbers at the top, one chart, and the detail underneath." },
    { name: "GIT repo agent", tint: "pink", line: "All branches tidy", you: "Anything stuck?", reply: "Nothing. Every branch is up to date, and the last change is saved." },
  ] },
  { name: "Support", mates: [
    { name: "HR agent", tint: "lime", line: "Draft for you to read", you: "Write the welcome note for new joiners.", reply: "The draft is ready. It is short, friendly, and covers the first day." },
  ] },
];
export const studios = [["midearth", "MidEarth"], ["proplay", "ProxPlay"], ["idlemine", "IdleMine"], ["stringmind", "StringMind"]];
export const chat = {
  with: "Website Development Agent",
  script: [
    { kind: "you", text: "Get the new ProxPlay page ready to launch." },
    { kind: "msg", who: "Website Development Agent", tint: "cyan", text: "The page is built. ProxPlay QA Tester, can you check it on every screen size?" },
    { kind: "event", text: "Handed to ProxPlay QA Tester" },
    { kind: "msg", who: "ProxPlay QA Tester", tint: "teal", text: "Checked. One button was too small on phones, and it is fixed now." },
    { kind: "event", text: "Handed to Deployment Agent" },
    { kind: "msg", who: "Deployment Agent", tint: "purple", text: "Ready to go live. I am waiting for your go ahead." },
  ] as { kind: "you" | "msg" | "event"; who?: string; tint?: Tint; text: string }[],
};
/** Where an agent stands inside the photograph, as fractions of the picture. */
export const seats = {
  chief: [{ tint: "orange", x: 0.5, y: 0.95, size: 0.82 }],
  caller: [{ tint: "green", x: 0.5, y: 0.93, size: 0.74 }],
};

export const mind = {
  title: ["Eternal", "evolutionary", "mind"],
  body: "Models come and go. The mind you build stays. Every agent remembers what it learns, picks up new skills and grows with your work, whichever model powers it.",
  // one line for each step of the stairs
  years: [
    ["Day 1", "Learns how you like things done."],
    ["Month 1", "Knows your projects and your people."],
    ["Month 6", "New model. Every memory kept."],
    ["Year 1", "Turns your best work into skills it can repeat."],
  ],
};
export const loop = {
  title: ["Recursive", "self improving", "intelligence", "Agents"],
  body: "Each turn begins where the last one ended. Agents hand work to each other, build on what came before, and learn how you work along the way.",
};

export type Job = { name: string; tint: Tint; tool: string; job: string; you: string; reply: string };
export const jobsHead = { title: "Give each agent a job", body: "Tell the Chief of Staff what you need. It splits the work, sends every agent its part and brings you back one answer." };
/** The team's real agents. The conversations are samples. */
export const jobs: Job[] = [
  { name: "Chief of Staff", tint: "orange", tool: "googlecalendar", job: "Runs the whole team. Splits a big request into parts, hands each one to the right agent, and brings you one answer.", you: "Plan the week for everyone.", reply: "Done. Every agent has its tasks, and your Friday is clear." },
  { name: "MidEarth", tint: "green", tool: "notion", job: "Looks after the world of MidEarth. Keeps its maps, stories and rules in one place, so nothing contradicts itself.", you: "Does the new village fit the story?", reply: "Yes, with one change. It should sit north of the river, not south." },
  { name: "Neuralease", tint: "indigo", tool: "ollama", job: "Works on smaller models that cost less to run. Prepares the examples, runs the tests and explains the results.", you: "Set up tonight's test.", reply: "It is set up. You will have the results, in plain words, by morning." },
  { name: "PREDIQON", tint: "coral", tool: "googledrive", job: "Turns raw numbers into forecasts and dashboards that people can read at a glance.", you: "What changed since last month?", reply: "Two numbers moved. I put both at the top, with the reason beside each one." },
  { name: "Game Designer", tint: "yellow", tool: "figma", job: "Shapes the ProxPlay games. Sketches levels, tunes the difficulty and writes the rules.", you: "Give me an idea for level five.", reply: "A bridge that folds behind you. I sketched three versions for you to pick from." },
  { name: "QA Tester", tint: "teal", tool: "linear", job: "Plays every build and tries every button. Reports what broke and exactly how to repeat it.", you: "Test the new build.", reply: "Finished. I found two bugs and filed both with the steps to repeat them." },
  { name: "Deployment", tint: "purple", tool: "slack", job: "Takes finished work live. Checks it first, waits for your yes, then confirms it is really working.", you: "Go live.", reply: "It is live. I opened the page myself, and everything loads." },
  { name: "Website Development", tint: "cyan", tool: "cursor", job: "Designs and builds websites, from the first idea to a page you can open and click.", you: "Make the headline stronger.", reply: "Done. It is shorter, larger, and says what you do in five words." },
  { name: "Dashboard Building", tint: "blue", tool: "hubspot", job: "Collects numbers from the tools you use and puts them on one clear page.", you: "Add sales to my dashboard.", reply: "Added. Sales sits next to sign ups, so you can compare them." },
  { name: "GIT repo", tint: "pink", tool: "github", job: "Keeps the code in order. Reviews changes, saves versions and explains what each one does.", you: "What went in today?", reply: "Three changes, all reviewed. The biggest one makes sign in faster." },
  { name: "HR", tint: "lime", tool: "gmail", job: "Handles the people side. Writes letters, answers policy questions and helps new joiners settle in.", you: "Invite the new joiner for Monday.", reply: "The invite is written. Read it once, and I will send it." },
];

/** One request, run by the whole team. from and to are names in jobs, "You" is the visitor. short travels on the line, text goes to the list. */
export type Message = { from: string; to: string; short: string; text: string };
export type Beat = { say: string; done?: string[]; send: Message[] };
const C = "Chief of Staff";
export const relay = {
  order: ["MidEarth", "Game Designer", "Website Development", "QA Tester", "Deployment", "GIT repo", "Dashboard Building", "PREDIQON", "Neuralease", "HR"],
  small: { "Game Designer": "Designer", "Website Development": "Website", "Dashboard Building": "Dashboard" } as Record<string, string>,
  ask: "Get the MidEarth launch page ready for Friday.",
  think: "On it. I am splitting this into ten jobs.",
  tasks: [
    { from: C, to: "MidEarth", short: "Check the story", text: "Check that every line on the page fits the MidEarth story." },
    { from: C, to: "Game Designer", short: "Pick five scenes", text: "Pick the five best scenes from the game." },
    { from: C, to: "Website Development", short: "Build the page", text: "Build the launch page. Game Designer will send you the scenes." },
    { from: C, to: "QA Tester", short: "Test every screen", text: "Test the page on phone, tablet and desktop." },
    { from: C, to: "Deployment", short: "Prepare the launch", text: "Prepare the launch for Friday, and wait for a yes." },
    { from: C, to: "GIT repo", short: "Save each version", text: "Save every version, so we can always go back." },
    { from: C, to: "Dashboard Building", short: "Count the visits", text: "Set up one page that counts visits from Friday." },
    { from: C, to: "PREDIQON", short: "Forecast visits", text: "Forecast how many people will visit on the first weekend." },
    { from: C, to: "Neuralease", short: "Lower the cost", text: "Find a smaller model for the help chat on the page." },
    { from: C, to: "HR", short: "Tell the team", text: "Write a short note to the team about Friday." },
  ] as Message[],
  working: "Everyone has their part. They are talking to each other now.",
  beats: [
    { say: "", send: [{ from: "Game Designer", to: "Website Development", short: "Five scenes", text: "Here are the five scenes. Put the bridge first." }, { from: "PREDIQON", to: "Dashboard Building", short: "Saturday is the peak", text: "Saturday will be the busiest day. Leave room for it." }], done: ["Game Designer", "PREDIQON"] },
    { say: "", send: [{ from: "MidEarth", to: "Website Development", short: "One name to fix", text: "The village is called Rivermoor. Please change the second line." }], done: ["MidEarth"] },
    { say: "", send: [{ from: "Website Development", to: "QA Tester", short: "Ready to test", text: "The page is ready, with the right name. Can you test it?" }, { from: "Neuralease", to: "Dashboard Building", short: "Smaller model found", text: "The help chat runs on a smaller model now. Please track its cost." }], done: ["Neuralease"] },
    { say: "", send: [{ from: "QA Tester", to: "Website Development", short: "Button too small", text: "The play button is too small on phones." }] },
    { say: "", send: [{ from: "Website Development", to: "QA Tester", short: "Fixed", text: "Fixed. It is easy to tap now." }, { from: "Website Development", to: "GIT repo", short: "Save this one", text: "This is the final version. Please save it." }], done: ["Website Development"] },
    { say: "", send: [{ from: "QA Tester", to: "Deployment", short: "All clear", text: "Everything passes on every screen. It is ready for Friday." }], done: ["QA Tester", "GIT repo"] },
    { say: "Results are coming in.", send: [{ from: "Deployment", to: C, short: "Ready to go live", text: "The launch is prepared. I am waiting for a yes." }, { from: "HR", to: C, short: "Note written", text: "The note to the team is written." }, { from: "Dashboard Building", to: C, short: "Counter is on", text: "The visits page is ready, with room for Saturday." }], done: ["Deployment", "HR", "Dashboard Building"] },
  ] as Beat[],
  final: "Ready for Friday. The page is built, tested and saved. Shall I put it live?",
  states: { wait: "Waiting", work: "Working", done: "Done" },
  note: "Sample task",
};

export const control = {
  title: "Control everything with your voice",
  body: "Voice and computer control are built into EMMX. Call an agent, tell it what you need, and see it work on your screen.",
  you: "You", agent: "EMMX", chief: "Chief of Staff", tint: "green" as Tint,
  open: "Open EMMX and go to the Chief of Staff.", opening: "Opening it now.", there: "The Chief of Staff is here.",
  ask: "Ask the team for an update on every project.", typed: "I need an update on every project. Please ask the team.",
  asking: "Asking all four now.", waiting: "They are answering now.",
  steps: ["You speak", "EMMX opens", "Team answers", "You decide"],
  updates: [
    { name: "MidEarth Agent", tint: "green", text: "The river map is finished. Village stories are next." },
    { name: "Neuralease Agent", tint: "indigo", text: "Both models are tested. The smaller one did better." },
    { name: "PREDIQON Agent", tint: "coral", text: "The new dashboard is ready for you to look at." },
    { name: "Deployment Agent", tint: "purple", text: "The ProxPlay page is tested and waits for your yes." },
  ] as { name: string; tint: Tint; text: string }[],
  summary: "Three projects are on track. The ProxPlay page needs your yes.",
  yes: "Good. Tell them to go live on Friday.", typedYes: "Go live with the ProxPlay page on Friday.",
  done: "Passed on. The Deployment Agent will go live on Friday.", said: "Done. The launch is set for Friday.",
  note: "Demo with sample data",
  points: [
    { title: "Talk to it", body: "Speak the way you would to a colleague. Interrupt at any time, and the agent keeps working while you talk." },
    { title: "Let it use the computer", body: "With your permission, an agent sees your screen and uses the mouse, the keyboard and the apps you are signed in to." },
    { title: "Stay in charge", body: "Watch every move it makes. Pause it whenever you like, do a step yourself, then hand the work back." },
  ],
};

/** What an agent can do. Every ability was checked against the installed app on 30 December 2026. */
export const powers = {
  title: "Everything an agent needs to do real work",
  body: "All of this is built into EMMX. Choose what each agent may use.",
  work: { title: "It does the work", line: "Its own browser, a private desktop, data, images, websites and your Android phone.", page: "Rivermoor opens on Friday", site: "MidEarth", go: "Play", chart: "Visits this week", phone: "Post is ready" },
  learn: { title: "It remembers and learns", line: "Long memory, new skills, shared knowledge and past conversations.", head: "What I know about you", notes: ["Likes short answers", "Reports go out on Friday"], fresh: "Just learned" },
  auto: { title: "It works without being asked", line: "Schedules, reactions, goals and many jobs at once.", time: "9:00", day: "Friday", list: [["Morning brief", "Ready to read"], ["New email from a client", "Reply drafted"]] },
  safe: { title: "You stay in control", line: "Approvals, hidden passwords, limits on every app and undo.", ask: "May I send this email to the client?", yes: "Allow", no: "Not now", said: { yes: "Allowed. Sending it once.", no: "Not sent. I will keep the draft." }, pass: "Password", hidden: "Hidden from the agent" },
  note: "Samples. Some abilities need a one time setup.",
};

export const home = {
  title: "Stored on your computer", body: "Workspaces, chats, files and browser data stay on the computer that runs EMMX, not on our servers.",
  list: [["chat", "Conversations"], ["folder", "Workspaces"], ["memory", "Memory"], ["skill", "Skills"], ["clock", "Automations"], ["browser", "Browser data"], ["lock", "Encrypted sign ins"], ["backup", "Backups"]],
};

export const models = {
  title: "Bring the AI you already have", body: "Run any of these inside EMMX with your own plan, or connect a local model.",
  // shown as logos only, the name is for screen readers
  list: [["codex", "Codex"], ["claude", "Claude Code"], ["gemini", "Gemini"], ["grok", "Grok"], ["cursor", "Cursor"], ["opencode", "OpenCode"], ["cline", "Cline"], ["ollama", "Ollama"], ["lmstudio", "LM Studio"]],
  apps: "They work in the apps you use", appsBody: "Connect an app once, then choose which agents may use it.",
  points: [
    { title: "Change the model, keep the mind", body: "When a plan reaches its limit, the agent can move to a backup model. Its chat and workspace go with it." },
    { title: "A model for every job", body: "Give each agent the model that suits its work. Change it whenever you like." },
    { title: "Queue the next task", body: "Send more work while an agent is busy. Pause, resume or cancel whenever you like." },
  ],
};
/** Connectors in the app, checked 30 December 2026. Shown as logos, the name is for screen readers. */
export const connectors = [["gmail", "Gmail"], ["slack", "Slack"], ["googlecalendar", "Google Calendar"], ["notion", "Notion"], ["github", "GitHub"], ["googledrive", "Google Drive"], ["outlook", "Outlook"], ["figma", "Figma"], ["hubspot", "HubSpot"], ["discord", "Discord"], ["googlesheets", "Google Sheets"], ["linear", "Linear"], ["microsoft_teams", "Microsoft Teams"], ["salesforce", "Salesforce"], ["stripe", "Stripe"], ["asana", "Asana"], ["googledocs", "Google Docs"], ["zoom", "Zoom"], ["trello", "Trello"], ["airtable", "Airtable"], ["confluence", "Jira and Confluence"], ["dropbox", "Dropbox"], ["instagram", "Instagram"], ["googlemeet", "Google Meet"], ["shopify", "Shopify"], ["linkedin", "LinkedIn"], ["one_drive", "OneDrive"], ["gitlab", "GitLab"], ["reddit", "Reddit"], ["mailchimp", "Mailchimp"], ["twitter", "X"], ["sentry", "Sentry"], ["canva", "Canva"], ["posthog", "PostHog"], ["zapier", "Zapier"], ["zendesk", "Zendesk"]];

export const faqHead = "Questions";
export const faq = [
  ["Can I use my ChatGPT or Claude plan?", "Yes. Codex signs in with your ChatGPT plan, and Claude Code with your Claude plan. Gemini uses a Google AI Pro or Ultra plan. OpenCode has free models that need no account."],
  ["Which AI models can EMMX use?", "Codex, Claude Code, Gemini, Grok, OpenCode, Cursor, Cline, Muse Code, Pi and Mercury models from Inception. You can also run any agent that speaks the Agent Client Protocol, connect an OpenAI compatible endpoint, or use local models in Ollama or LM Studio."],
  ["What happens when my plan reaches its limit?", "An agent can move to a backup model on another provider. It keeps its chat and workspace, and a note in the chat shows the switch."],
  ["How do I start?", "Download EMMX and connect a provider. Describe the agent you want in one prompt, check its instructions and save it. Then send it work."],
  ["Where does my data go?", "Workspaces, conversations, attachments and browser data stay on the computer that runs EMMX. The AI provider you choose receives the prompts your agents send to it, and the pages agents open use the network."],
  ["Is it safe to let agents work on my computer?", "EMMX is a development preview. Agents can read and change files, run commands, use the network and control the browser without asking each time. Give them only tasks you trust, and keep backups."],
];

export const download = {
  title: "Download EMMX",
  body: "Choose your platform. Run Codex, Claude, Gemini, Grok, OpenCode, Muse Code, Pi or your own model from one desktop app, and talk to your agents from your phone.",
  ready: "Available", soon: "Coming soon",
  // Put a link in href and the card turns into a working "Available" download.
  // The public releases page holds a Windows installer only, checked 30 December 2026.
  cards: [
    { id: "macos", os: "apple", name: "macOS", need: "macOS 13+ · Apple silicon", href: "" },
    { id: "win", os: "windows", name: "Windows", need: "Windows 10+ · x64", href: links.windows },
    { id: "linux", os: "linux", name: "Linux", need: "x64 · AppImage", href: "" },
    { id: "ios", os: "apple", name: "iPhone", need: "App Store · Connects to your computer", href: "" },
    { id: "android", os: "android", name: "Android", need: "Google Play · Connects to your computer", href: "" },
  ],
};

export const finale = { title: ["Meet your", "first teammate"], body: "Every infinite thing starts once.", cta: "Download EMMX" };
export const footer = {
  line: "Eternal evolutionary mind. Recursive self improving intelligence Agents. The seed of infinite intelligence.",
  links: [["Log in", links.login], ["Releases", links.releases], ["GitHub", links.github], ["License", links.license]],
  legal: "© 2026 EMMX Labs. All rights reserved.",
};
