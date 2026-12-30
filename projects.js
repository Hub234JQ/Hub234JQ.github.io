/*
  ONE place for all project content.
  - Home page cards and project detail pages (project.html?id=...) are both built from this list.
  - To add a project: copy one block, give it a unique `id`, fill in the fields.
  - Images: put a cover at images/projects/<id>.jpg (16:10).
    Optional gallery: `gallery: [{ src: "images/projects/<id>/01.jpg", caption: "..." }]` (plain path strings also work).
  - links: buttons; a relative url like "demos/<id>/" points at a demo hosted in this site
  - github: repo URL (shows a GitHub button on the card and detail page)
  - category: "web" | "data" | "mobile" | "game" | "design"
*/
const PROJECTS = [
  {
    id: "mustergo",
    github: "https://github.com/Croptics/VJMDynamics-NYP-x-SCCCI-",
    title: "MusterGo",
    feature: true,
    homeFeatured: true,
    homeCover: "images/projects/mustergo/01.jpg",
    homeCoverAlt: "MusterGo sample dashboard showing trip headcount and coach status",
    category: "web",
    year: "2026",
    place: "NYP × SCCCI AI Challenge (FSAD)",
    role: "Admin dashboard, auth & attendance lead",
    team: "Team of 6",
    colors: ["#4f46e5", "#06b6d4"],
    cardSummary: "I built the admin dashboard and offline attendance sync for SCCCI delegation trips.",
    summary: "A live headcount and attendance app for SCCCI overseas delegations, built so that no one gets left behind. Staff track trips on desktop while delegates check in by QR code or face scan on mobile.",
    cardDetail: "I built the <strong>admin dashboard and authentication</strong>, including a 25-key permission system for role-based access. I also built <strong>offline-first attendance sync</strong> for low-connectivity trips, and I <strong>deployed the full stack</strong> to Alibaba Cloud with Nginx and PM2.",
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL (Neon)", "JWT", "Alibaba Cloud ECS", "Nginx", "PM2"],
    preview: { reloadOnResize: true, note: "Open the live prototype with sample-only names and no contact or passport details. Changes stay in this browser and never reach the production database. The guide shows which screens I built. Switch to Phone to see the app staff carry on trips.", versions: [{ label: "Live prototype", url: "https://hub234jq.github.io/demos/mustergo/dashboard" }] },
    links: [{ label: "Open the live prototype", url: "https://hub234jq.github.io/demos/mustergo/dashboard" }],
    stats: [
      { value: "25", label: "Permission keys" },
      { value: "6", label: "Feature modules" },
      { value: "Live", label: "Deployed on cloud" }
    ],
    problem: "When SCCCI takes business delegations overseas, staff count heads by hand at every stop: on the coach, at the hotel, at each venue. On a packed itinerary, it's easy for someone to be missed. The challenge was to make sure no one gets left behind, even where the internet connection is poor.",
    solution: "MusterGo is a real-time trip tracking app. Admins and staff run trips from a desktop dashboard, while delegates are checked in by QR code or on-device face recognition on mobile. Anyone missing, late or flagged shows up instantly on both.",
    contributions: [
      "<strong>InsightMetrics admin dashboard:</strong> live KPIs, full delegate management, a reverse-headcount \"Missing\" list, room management, checkpoint history and analytics.",
      "<strong>Authentication and accounts:</strong> signed JWT sessions with one active session per account, a 25-key permission system and named role templates that scope what each staff level can see.",
      "<strong>Multi-checkpoint attendance:</strong> attendance is tracked per stop, not just per day, and each delegate is marked Late or Arrived automatically against that stop's own cutoff time.",
      "<strong>Offline-first sync:</strong> a read and write cache using the outbox pattern, so attendance taken with no signal syncs safely once the device is back online.",
      "<strong>Deployment:</strong> I configured and deployed the full stack to an Alibaba Cloud ECS VM, with Nginx as the reverse proxy and PM2 managing the processes."
    ],
    layers: [
      { name: "Staff dashboard & mobile app", owner: "Shared", tags: ["React", "Vite"], text: "Admins and staff run trips from a desktop dashboard, and on-ground staff carry a phone app. I built the InsightMetrics admin dashboard: live KPIs, delegate management, the reverse-headcount Missing list, rooms, checkpoint history and analytics. Teammates built the other screens." },
      { name: "Check-in: QR code & face scan", owner: "Team", tags: ["QR", "On-device face recognition"], text: "Delegates are checked in by scanning a QR code or by face recognition that runs on the device. My teammates built this layer. My attendance logic records every check-in it produces." },
      { name: "Auth & permissions", owner: "Mine", tags: ["JWT", "25 permission keys", "Role templates"], text: "Signed JWT sessions with one active session per account. A 25-key permission system with named role templates decides what each staff level can see and do. Screens are gated on the front end, every route checks the same keys on the server, and a session check every 15 seconds logs a user out if their permissions change." },
      { name: "Offline-first sync", owner: "Mine", tags: ["Outbox pattern", "Local cache"], text: "Trips often have no signal. Reads are cached, and every write goes into an outbox with its own event ID. When the device comes back online the outbox replays in order, so no check-in is lost or counted twice." },
      { name: "API & checkpoint logic", owner: "Shared", tags: ["Node.js", "Express"], text: "An Express API serves every feature, with permission checks on each route. I wrote the checkpoint schedulers: attendance is tracked per stop, everyone who boarded is reset for a re-scan at the next stop, and anyone not scanned by that stop's cutoff is marked Late automatically." },
      { name: "Data & deployment", owner: "Shared", tags: ["PostgreSQL (Neon)", "Alibaba Cloud ECS", "Nginx", "PM2"], text: "Trip and attendance data lives in PostgreSQL on Neon. I deployed the full stack to an Alibaba Cloud ECS virtual machine, with Nginx as the reverse proxy and PM2 keeping the Node processes running." }
    ],
    learned: "This was my first time owning the auth and permissions layer that every teammate's feature depends on. It taught me to design for other developers as well as end users, and to keep the team's Git history honest about who built what.",
    gallery: [
      { src: "images/projects/mustergo/01.jpg", caption: "Admin dashboard: live KPIs, coach status and history" },
      { src: "images/projects/mustergo/02.jpg", caption: "Trip board: coaches, check-ins and itinerary" },
      { src: "images/projects/mustergo/03.jpg", caption: "Exception inbox with critical alerts" },
      { src: "images/projects/mustergo/04.jpg", caption: "MusterChat: team messaging and trip assistant" },
      { src: "images/projects/mustergo/05.jpg", caption: "Account control with role-based permissions" },
      { src: "images/projects/mustergo/06.jpg", caption: "Mobile staff app: home" },
      { src: "images/projects/mustergo/07.jpg", caption: "Mobile: live headcount and delegate status" },
      { src: "images/projects/mustergo/08.jpg", caption: "Mobile: manual check-in by coach" }
    ]
  },
  {
    id: "shopsphere",
    title: "ShopSphere CRM Platform",
    feature: true,
    badge: "In progress",
    category: "data",
    year: "2026",
    place: "NYP · AI Model Deployment (AIM)",
    role: "Client lead & front-end",
    team: "Team of 5",
    colors: ["#059669", "#22d3ee"],
    cardSummary: "I built the dashboard staff use to approve offers for customers at risk of leaving.",
    summary: "A data and ML platform for a simulated global retailer that predicts which customers are drifting away and builds a weekly win-back offer list for the CRM team to approve.",
    cardDetail: "I lead the client relationship and built the <strong>Streamlit staff dashboard</strong>, backed by <strong>160+ automated tests</strong>. I also own three <strong>Airflow data pipelines</strong> end to end, along with their contracts and governance.",
    stack: ["Python", "Streamlit", "Apache Airflow", "PostgreSQL", "Docker", "MLflow", "pytest", "GitLab CI"],
    links: [],
    stats: [
      { value: "160+", label: "Automated tests" },
      { value: "3", label: "Live pipelines I own" },
      { value: "0", label: "Duplicate records on re-run" }
    ],
    problem: "ShopSphere, a simulated retailer operating in 5 countries, is losing customers. Its CRM team needs a weekly list of customers worth winning back, with the right voucher for each, without overspending the budget or contacting the same person twice.",
    solution: "We're building a full platform: data pipelines pull from 17 sources into a governed database, an AutoML model scores how likely each customer is to churn, and a staff dashboard lets CRM review and approve the weekly win-back list.",
    contributions: [
      "<strong>Staff dashboard (Streamlit):</strong> win-back approval within budget with Ready, Skipped and Blocked lists; a customer lookup for service agents; a marketing overview; and a data health page showing live pipeline status.",
      "<strong>Three pipelines, end to end:</strong> support tickets from an API every 5 minutes, the daily customer service roster from files, and the offer catalogue, each with data contracts, quarantine for bad rows and email alerts.",
      "<strong>Data quality and privacy:</strong> cross-field rules, freshness alerts that email once per problem rather than every run, and a privacy scrubber that removes emails, phone numbers, NRICs and card numbers from exports.",
      "<strong>Testing and CI:</strong> 119 front-end and 44 pipeline tests, run on every push in GitLab CI.",
      "<strong>Client lead:</strong> I wrote the requirements and design spec and the team risk register, and I keep the AI-use declaration up to date."
    ],
    learned: "Data work is mostly about trust. A dashboard is only useful if staff can believe its numbers, so I made every number traceable back to the database and every failure visible.",
    gallery: [
      { src: "images/projects/shopsphere/01.jpg", caption: "Weekly win-back list: approve offers within the country's budget" },
      { src: "images/projects/shopsphere/02.jpg", caption: "Customer lookup for service agents, with a red/green offer card" },
      { src: "images/projects/shopsphere/03.jpg", caption: "Marketing & operations overview by country" },
      { src: "images/projects/shopsphere/04.jpg", caption: "Data health: source freshness and pipeline status" },
      { src: "images/projects/shopsphere/05.jpg", caption: "Getting started guide for each staff role" }
    ]
  },
  {
    id: "revision-quiz",
    github: "https://github.com/Hub234JQ/LockInLah",
    title: "LockInLah",
    cover: "images/projects/lockinlah.jpg",
    coverAlt: "Purple LockInLah lightbulb and graduation cap icon",
    homeFeatured: true,
    homeCover: "images/projects/revision-quiz/02.jpg",
    homeCoverAlt: "LockInLah sample quiz review with an explanation and progress tracker",
    badge: "Live",
    category: "web",
    year: "2026",
    place: "Personal project",
    role: "Solo developer",
    colors: ["#1240e0", "#4cc985"],
    cardSummary: "Turn lecture notes into practice quizzes, see which questions you miss and keep track of deadlines.",
    summary: "A revision web app for polytechnic students. Upload your notes, slides or lab files and AI turns them into a quiz, with a tracker that shows what you got right and wrong, and an AI tutor chat for every question.",
    stack: ["HTML/CSS", "JavaScript", "Firebase Auth", "Cloud Firestore", "Gemini API", "PDF.js", "GitHub Pages"],
    preview: { note: "The live app. Sign in with Google to try it, or open it in a new tab.", versions: [{ label: "Live app", url: "https://hub234jq.github.io/LockInLah/" }] },
    links: [{ label: "Open the app", url: "https://hub234jq.github.io/LockInLah/" }],
    stats: [
      { value: "7", label: "File types it reads" },
      { value: "30", label: "Questions per uploaded file" },
      { value: "Live", label: "Sync across phone and laptop" }
    ],
    problem: "Revising for my Applied Machine Learning test meant flipping between lab PDFs, notebooks and slides with no way to test myself or see which topics I was weak in. Classmates had the same problem for every module.",
    solution: "A single-page web app. Students sign in with Google, upload their own module files, and AI writes multiple-choice and write-the-code questions from them. A tracker shows one coloured square per question, and an AI tutor chat explains any question in simple words, with short code examples.",
    contributions: [
      "<strong>Quiz engine and tracker:</strong> shuffled quizzes by topic, \"only my wrong ones\" retries, resume where you stopped, and a per-question right/wrong tracker.",
      "<strong>Make a quiz from your own files:</strong> reads PDF, HTML, Jupyter notebooks and text in the browser, then has Gemini write up to 30 questions per file, grounded in that material.",
      "<strong>AI tutor chat:</strong> a draggable chat window for the question you are on, which handles informal messages and Singlish, keeps chat history per question, and switches to a faster model if one is slow.",
      "<strong>Accounts and live sync:</strong> Google sign-in with Firebase, and each account's projects, progress and chats are kept private in Cloud Firestore and synced live between phone and laptop.",
      "<strong>Mobile-first UI:</strong> designed for phones first, with large tap targets, a chat that stays above the keyboard, and light and dark themes."
    ],
    learned: "I learned to design for real students, not just myself. Prompts had to expect short forms and typos, explanations had to stay true to the lecture notes while using plain words, and sync had to keep each person's data separate.",
    gallery: [
      { src: "images/projects/revision-quiz/01.jpg", caption: "Home tracker: progress per lab, one square per question" },
      { src: "images/projects/revision-quiz/02.jpg", caption: "Reviewing a question with its explanation" },
      { src: "images/projects/revision-quiz/03.jpg", caption: "AI tutor chat with a short code example" },
      { src: "images/projects/revision-quiz/04.jpg", caption: "New users start by making their first quiz" },
      { src: "images/projects/revision-quiz/05.jpg", caption: "New project: upload notes, slides or lab files" },
      { src: "images/projects/revision-quiz/06.jpg", caption: "Google sign-in with a privacy notice" },
      { src: "images/projects/revision-quiz/07.jpg", caption: "Phone: tracker and question" },
      { src: "images/projects/revision-quiz/08.jpg", caption: "Phone: chat window over the quiz" }
    ]
  },
  {
    id: "hand-spell",
    title: "Hand Spell",
    badge: "Live · Patch",
    category: "game",
    year: "2026",
    place: "Personal project · Patch.gg",
    role: "Game designer & director (AI-assisted development)",
    colors: ["#7c3aed", "#38e8ff"],
    cardSummary: "Write English spell words in mid-air with your webcam or touch to cast Fire, Ice and Stone magic in a 3D painted valley.",
    summary: "A 3D browser spellcasting sandbox on Patch, inspired by World Break's Dark Arts and Small Magic. Write FIRE, ICE or STONE in mid-air with your hand or mouse to unleash elemental magic on destructible cottages, NPCs and a summonable Golem boss.",
    cardDetail: "I designed the <strong>webcam hand-written word spell loop</strong> (FIRE, ICE, STONE), destructible hamlet physics, NPC reactions and layered Web Audio SFX, then directed AI coding agents to build and publish it live on Patch.",
    stack: ["Three.js", "TypeScript", "MediaPipe HandLandmarker", "Web Audio API", "Vite", "Patch.gg"],
    links: [
      { label: "Play live on Patch", url: "https://patch.gg/play/jq9/hand-spell" },
      { label: "Patch game page", url: "https://patch.gg/games/jq9/hand-spell" }
    ],
    stats: [
      { value: "3", label: "Word spells (FIRE / ICE / STONE)" },
      { value: "100%", label: "Local on-device hand tracking" },
      { value: "Live", label: "Desktop & mobile on Patch" }
    ],
    problem: "Most browser magic games bind spells to hotkeys. I wanted casting to feel like writing glowing Dark Art script across the sky in anime—using a regular webcam or phone screen with no extra hardware.",
    solution: "Hand Spell pairs locally bundled MediaPipe hand tracking with an offline multi-stroke English word recognizer. Point your index finger to write FIRE, ICE or STONE across the sky, curl your fist between letters, and open your palm to unleash the spell in a hand-painted 3D valley.",
    contributions: [
      "<strong>Webcam & touch word-spell casting:</strong> 3D joint-angle finger tracking with a One-Euro adaptive filter, plus an offline multi-stroke raster + Levenshtein recognizer for free-style English writing.",
      "<strong>Three elemental anime spells:</strong> Crimson Flare (spreading flames, smoke and embers), Cocytus Lance (5 lock-on crystal spears that freeze NPCs in ice prisons) and Gaia Meteor (sky-summoned boulder + erupting earth fangs).",
      "<strong>Destructible hamlet & NPCs:</strong> stone-and-timber cottages, watchtower, crates, barrels, training dummies, wandering guards/mages and a summonable Hyperion Golem boss, with one-key village rebuild (R).",
      "<strong>Painted Valley environment:</strong> integrated blendi's open-source Painted Valley (MIT/CC0) with swaying wildflower meadow, heaped cumulus clouds, mountains and time-of-day cycling (T).",
      "<strong>Self-contained Patch release:</strong> bundled MediaPipe WASM and model weights locally to pass Patch's strict CSP, with procedural reverb Web Audio SFX and zero external runtime calls."
    ],
    learned: "Air-writing is much harder than single-gesture recognition because players need a clean pen-up state between letters. Switching from 2D Y-thresholds to 3D joint angles and adding a One-Euro filter made hand casting far more reliable.",
    note: "Built with AI coding agents that I directed and playtested. Webcam video stays 100% local in your browser and is never uploaded. Environment adapted from blendi/painted-valley on Patch (MIT/CC0).",
    gallery: [
      { src: "images/projects/hand-spell/01.jpg", caption: "Painted Valley Edition (v0.2.0): wildflower meadow, cumulus clouds and destructible cottages" },
      { src: "images/projects/hand-spell/02.jpg", caption: "Early Twilight Hamlet build (v0.1.0): moonlit cobblestone plaza and arcane floor seal" }
    ]
  },
  {
    id: "dream-rift",
    title: "Dream Rift: Battlegrounds",
    badge: "Roblox game",
    category: "game",
    year: "2026",
    place: "Personal project · Roblox",
    role: "Game designer & director (AI-assisted development)",
    colors: ["#2563eb", "#22d3ee"],
    cardSummary: "I designed and playtested this four-fighter Roblox game. AI agents wrote the code.",
    summary: "A Roblox fighting game with four original fighters, boss dungeons, gear and a neon city map. I design every system and direct AI coding agents to build it in Roblox Studio, then playtest each version.",
    cardDetail: "I designed the <strong>fighters, combos and maps</strong>, and directed AI coding agents (Claude and Codex) to write the Luau. Each update is <strong>playtested in Studio</strong> before I accept it (now on v226).",
    stack: ["Roblox Studio", "Luau", "AI coding agents (Claude, Codex)", "Game design"],
    links: [{ label: "Open on Roblox", url: "https://www.roblox.com/games/126516662946404" }],
    stats: [
      { value: "4", label: "Original fighters" },
      { value: "v226", label: "Current build" },
      { value: "Live", label: "On Roblox" }
    ],
    problem: "I wanted to learn how real games are made: combat that feels good, systems that save progress, and maps that guide players. Battlegrounds games are popular on Roblox, so I set out to make one with my own characters.",
    solution: "Dream Rift is a 3D fighting game. Players unlock a fighter, learn its combos, clear dungeons and farm bosses for gear, then fight other players in the Neon District and the Rift Courtyard hub.",
    contributions: [
      "<strong>Game design:</strong> four original fighters (Stretch Brawler, Soul Blade, Rift Warden, Rift Striker), each with its own move set, combo timing and ultimate.",
      "<strong>Directing the build:</strong> I wrote each feature as a clear brief, had AI coding agents implement it in Luau, and reviewed the result before keeping it.",
      "<strong>Playtesting:</strong> each update is tested in Studio play mode, with what passed and what was still open recorded in a changelog.",
      "<strong>Prototyping:</strong> moves, maps and the first-session flow were mocked up as small web previews first, so I could tune timing before building them in the game.",
      "<strong>Content:</strong> dungeons and farm bosses, gear and equipment, the Shard Rally event, a title screen and an intro film."
    ],
    learned: "Directing AI agents is still real engineering. The quality came from precise briefs, small testable steps and refusing changes I had not seen working in play mode.",
    note: "Built with AI coding agents that I directed. The design, briefs, testing and final decisions are mine. Roblox needs you to sign in to play. The first five images are real in-game shots from Roblox Studio. The cover and the Blueblade image are promotional art.",
    gallery: [
      { src: "images/projects/dream-rift/game-01.jpg", caption: "In game: the Rift Courtyard hub arena" },
      { src: "images/projects/dream-rift/game-02.jpg", caption: "In game: Neon District city map" },
      { src: "images/projects/dream-rift/game-03.jpg", caption: "In game: Rift Observatory, with Neon District behind" },
      { src: "images/projects/dream-rift/game-04.jpg", caption: "In game: Amber Crossing dungeon (Lv 15–35)" },
      { src: "images/projects/dream-rift/game-05.jpg", caption: "In game: Training Ground with Combo and Break labs" },
      { src: "images/projects/dream-rift/01.jpg", caption: "Promo artwork: Blueblade Awakening" },
      { src: "images/projects/dream-rift/02.jpg", caption: "Map plan: the Rift Courtyard hub and its portals" },
      { src: "images/projects/dream-rift/03.jpg", caption: "Map and HUD concept: Neon District" },
      { src: "images/projects/dream-rift/04.jpg", caption: "Move preview: Rift Warden's blade combos" },
      { src: "images/projects/dream-rift/05.jpg", caption: "Move preview: Rift Striker's combo chain" },
      { src: "images/projects/dream-rift/06.jpg", caption: "First-session flow: unlock your first fighter" },
      { src: "images/projects/dream-rift/07.jpg", caption: "Attack button icon" }
    ]
  },
  {
    id: "wildrun-ranch",
    title: "Wildrun Ranch: Steal & Ride",
    badge: "In progress",
    category: "game",
    year: "2026",
    place: "Personal project · Roblox",
    role: "Game designer & director (AI-assisted development)",
    colors: ["#16a34a", "#f59e0b"],
    cardSummary: "Sneak past guardians, hatch animals and ride them home to your ranch.",
    summary: "A Roblox collecting game: sneak past guardians, steal mystery cages, hatch animals and ride them home to grow your ranch.",
    cardDetail: "I designed the <strong>steal-and-escape loop</strong>, 14 animals across four stages, rarities and ranch income, and directed AI agents to build it. Each update is playtested in Studio.",
    stack: ["Roblox Studio", "Luau", "DataStores", "AI coding agents (Claude, Codex)"],
    links: [{ label: "Open on Roblox", url: "https://www.roblox.com/games/135855245453947" }],
    stats: [
      { value: "14", label: "Animals" },
      { value: "4", label: "Stages" },
      { value: "v54", label: "Current build" }
    ],
    problem: "After a fighting game, I wanted to design something calmer with a strong collect-and-grow loop, where risk and reward are easy to feel.",
    solution: "Players run up a trail through four biomes, grab a mystery cage and escape the guardian. Animals hatch with a rarity, earn cash in pens, can be ridden, and train Speed so players reach harder stages.",
    contributions: [
      "<strong>Core loop:</strong> steal, escape, hatch, house, earn. Low Speed means the guardian wakes sooner and chases faster.",
      "<strong>Progression:</strong> 14 animals over Clover Grove, Ember Ridge, Crystal Hollow and Twilight Wilds, with Common to Godly rarities.",
      "<strong>Riding:</strong> mounted animals with saddles and a ride height that adapts to the player's avatar.",
      "<strong>Economy and UI:</strong> pen income, an Animal Exchange to buy and sell, a collection journal and saved progress.",
      "<strong>Testing:</strong> each update is checked in Studio play mode, with results and open issues logged in the changelog."
    ],
    note: "Still in development and not yet listed publicly. Built with AI coding agents that I directed. The gallery images are real in-game shots from Roblox Studio; the cover is promotional icon art.",
    gallery: [
      { src: "images/projects/wildrun-ranch/game-01.jpg", caption: "In game: the animal lineup on Ranch Road" },
      { src: "images/projects/wildrun-ranch/game-02.jpg", caption: "In game: barns and pens where animals earn cash" },
      { src: "images/projects/wildrun-ranch/game-03.jpg", caption: "In game: Clover Grove's Moss Bear guardian, with Ember Ridge ahead" },
      { src: "images/projects/wildrun-ranch/game-04.jpg", caption: "In game: Crystal Hollow's Amber Buffalo guarding the path to Twilight Wilds" },
      { src: "images/projects/wildrun-ranch/01.jpg", caption: "Game icon artwork" }
    ]
  },
  {
    id: "sgen",
    github: "https://github.com/Generic-Inc/SGEN",
    title: "SGEN",
    homeFeatured: true,
    category: "web",
    year: "2025",
    place: "Nanyang Polytechnic",
    role: "Messaging feature developer",
    colors: ["#7c5cff", "#22d3ee"],
    cardSummary: "I built real-time chat for an app connecting Singaporean youths and seniors.",
    summary: "A web app that connects Singaporean youths and seniors through shared interests. I built the real-time messaging feature.",
    stack: ["Python", "Flask", "Flask-SocketIO", "HTML/CSS", "JavaScript"],
    preview: { note: "The interactive demo, running here with fictional data. Start with the chat: that's the part I built.", versions: [{ label: "Interactive demo", url: "https://hub234jq.github.io/demos/sgen/" }] },
    links: [{ label: "Try the interactive demo", url: "demos/sgen/" }],
    problem: "Youths and seniors in Singapore often live side by side but rarely connect. SGEN matches them through shared interests, such as cooking, gardening or games, so they can start a conversation.",
    solution: "A web platform where users create profiles, get matched by interest and chat with each other.",
    contributions: [
      "Built the messaging feature with Flask-SocketIO for real-time, two-way chat between matched users.",
      "Reviewed and verified code integration across the team's modules to make sure features worked together, keeping quality high against the rubric as requirements changed."
    ],
    gallery: [
      { src: "images/projects/sgen/01.jpg", caption: "Home feed with posts from your communities" },
      { src: "images/projects/sgen/02.jpg", caption: "A community page" },
      { src: "images/projects/sgen/03.jpg", caption: "Community chat, senior-friendly view" },
      { src: "images/projects/sgen/04.jpg", caption: "Community chat, youth view" },
      { src: "images/projects/sgen/05.jpg", caption: "Editing a sent message" },
      { src: "images/projects/sgen/06.jpg", caption: "Emoji picker in chat" },
      { src: "images/projects/sgen/07.jpg", caption: "Community events calendar" },
      { src: "images/projects/sgen/08.jpg", caption: "Members and roles" },
      { src: "images/projects/sgen/09.jpg", caption: "Community info panel" },
      { src: "images/projects/sgen/10.jpg", caption: "Log in" },
      { src: "images/projects/sgen/11.jpg", caption: "Sign up" },
      { src: "images/projects/sgen/12.jpg", caption: "Onboarding: complete your profile" }
    ]
  },
  {
    id: "hospital-ed",
    title: "Hospital ED Data Analysis",
    category: "data",
    year: "2025",
    place: "Nanyang Polytechnic",
    role: "Data analyst",
    colors: ["#0ea5e9", "#34d399"],
    cardSummary: "A Power BI dashboard showing when emergency department queues build up.",
    summary: "A Power BI analysis of emergency department patient flow that identifies wait-time bottlenecks, peak demand and arrival patterns.",
    stack: ["Power BI", "Power Query", "Data Cleaning", "Visualisation"],
    links: [],
    problem: "Emergency departments struggle with long waits and bed shortages at peak times. The hospital needed to understand when and why bottlenecks happen.",
    solution: "An interactive Power BI dashboard covering patient visits, outcomes, wait times by urgency, satisfaction, resource use, nurses on shift per hour, and anomaly detection on monthly patient counts.",
    contributions: [
      "Cleaned and transformed the raw healthcare data in Power BI (sorting, filtering, removing bad rows) so the analysis was accurate.",
      "Built visuals mapping peak demand, arrival patterns and wait time by urgency.",
      "Presented the findings in simple, high-impact charts so non-technical stakeholders could act on them."
    ],
    gallery: [
      { src: "images/projects/hospital-ed/01.jpg", caption: "Home dashboard: descriptive, resource and predictive analytics" },
      { src: "images/projects/hospital-ed/02.jpg", caption: "Patient satisfaction vs waiting time" },
      { src: "images/projects/hospital-ed/03.jpg", caption: "Length of stay by urgency" },
      { src: "images/projects/hospital-ed/04.jpg", caption: "Outcome distribution by urgency" },
      { src: "images/projects/hospital-ed/05.jpg", caption: "Arrival periods: busiest days and times" }
    ]
  },
  {
    id: "csc",
    github: "https://github.com/Hub234JQ/UIUX-Assigment",
    title: "Community Service Club Website",
    category: "web",
    year: "2025",
    place: "Nanyang Polytechnic",
    role: "Co-lead developer",
    colors: ["#8b5cf6", "#ec4899"],
    cardSummary: "I designed the club’s home, about and event detail pages.",
    summary: "The club's website, which showcases its events, volunteering initiatives and impact so new members can see what the club does and join in.",
    stack: ["HTML", "CSS", "JavaScript", "UI/UX"],
    preview: { note: "The real site, running here. Its guide shows which pages I built; use the site's menu for the rest.", versions: [{ label: "Live site", url: "https://hub234jq.github.io/UIUX-Assigment/index.html" }] },
    links: [{ label: "Visit site", url: "https://hub234jq.github.io/UIUX-Assigment/index.html" }],
    problem: "Prospective members had no easy way to see what the Community Service Club does or how to get involved.",
    solution: "A website that presents the club's featured events, photo highlights and volunteering programmes, with a clear path to join.",
    contributions: [
      "Co-led development and the UI/UX design of the site.",
      "Built the home page (featured events, how to start volunteering), the About Us page and the six event detail pages; teammates built the Events listing, Contact and Sign Up pages.",
      "Wrote content focused on transparency, showing what each initiative achieved."
    ],
    gallery: [
      { src: "images/projects/csc/01.jpg", caption: "Home page with featured events" },
      { src: "images/projects/csc/02.jpg", caption: "Events page" },
      { src: "images/projects/csc/03.jpg", caption: "About us and our mission" },
      { src: "images/projects/csc/04.jpg", caption: "Membership sign-up form" }
    ]
  },
  {
    id: "gpa-calculator",
    github: "https://github.com/Hub234JQ/gpa_calculator",
    title: "GPA Calculator",
    category: "mobile",
    year: "2024",
    place: "ITE College Central",
    role: "Developer",
    colors: ["#2563eb", "#60a5fa"],
    cardSummary: "Calculate your GPA from module credits and grades.",
    summary: "A cross-platform mobile app built with Flutter. Students enter their modules, credits and grades and get their GPA instantly.",
    stack: ["Flutter", "Dart", "Android / iOS"],
    links: [],
    problem: "Working out a GPA by hand is slow and easy to get wrong, especially when modules carry different credits.",
    solution: "A simple mobile app that calculates a weighted GPA as students add their modules.",
    contributions: [
      "Designed and built the app in Flutter, my first mobile project.",
      "Built the GPA calculation, weighted by module credits."
    ],
    gallery: [
      { src: "images/projects/gpa-calculator/01.jpg", caption: "Adding a course: module name, grade and credit units" },
      { src: "images/projects/gpa-calculator/02.jpg", caption: "Course list with the credit-weighted total GPA" },
      { src: "images/projects/gpa-calculator/03.jpg", caption: "Editing a course updates the GPA instantly" },
      { src: "images/projects/gpa-calculator/04.jpg", caption: "Each course card can be saved, edited or deleted" }
    ]
  },
  {
    id: "earsound",
    github: "https://github.com/Hub234JQ/Earbud-E-commerce",
    title: "EarSound Store",
    badge: "Concept",
    category: "web",
    year: "2023",
    place: "ITE · Front-end Web Development",
    role: "Main developer",
    colors: ["#10b981", "#a3e635"],
    cardSummary: "A headphone store with my Adobe XD design and a working cart.",
    summary: "A responsive online store for earphones and headphones, built from my own Adobe XD design, with a working JavaScript cart. Refreshed in 2026.",
    stack: ["HTML5", "Bootstrap", "JavaScript", "Adobe XD"],
    preview: { note: "Both versions are live. In the 2026 refresh, add something to the cart, search, or switch to dark mode.", versions: [{ label: "2026 refresh", url: "https://hub234jq.github.io/Earbud-E-commerce/" }, { label: "Original 2023", url: "https://hub234jq.github.io/Earbud-E-commerce/original-2023/" }] },
    links: [{ label: "Visit site", url: "https://hub234jq.github.io/Earbud-E-commerce/" }, { label: "Original 2023 version", url: "https://hub234jq.github.io/Earbud-E-commerce/original-2023/" }],
    problem: "The brief: turn my own Adobe XD mockup from an earlier lab into a real, responsive online store, in six weeks (May to June 2023).",
    solution: "A full shopping flow, from the home page to products, cart and order confirmation, that adapts from desktop to mobile using Bootstrap.",
    contributions: [
      "Built every page by hand in HTML5, using Bootstrap's grid to make it responsive.",
      "Built a working cart page in JavaScript and a contact form that sends to email.",
      "Added an order confirmation page with an estimated delivery date, like a real store.",
      "Designed the footer with social links, policy pages and back-to-top navigation."
    ],
    note: "This is a demo store. Nothing is actually for sale. In 2026 I redesigned it without Bootstrap: a cart that follows you between pages, working search and filters, checkout with a receipt, and light/dark themes. The 2023 original is still live.",
    gallery: [
      { src: "images/projects/earsound/08.jpg", caption: "2026 refresh: home page" },
      { src: "images/projects/earsound/09.jpg", caption: "2026: product grid with filters (dark mode)" },
      { src: "images/projects/earsound/10.jpg", caption: "2026: cart with quantities and order summary" },
      { src: "images/projects/earsound/11.jpg", caption: "2026: order confirmation with receipt" },
      { src: "images/projects/earsound/12.jpg", caption: "2026: on a phone" },
      { src: "images/projects/earsound/01.jpg", caption: "2023: responsive layout on a narrow screen" },
      { src: "images/projects/earsound/02.jpg", caption: "2023: product catalogue" },
      { src: "images/projects/earsound/03.jpg", caption: "2023: JavaScript cart" },
      { src: "images/projects/earsound/04.jpg", caption: "2023: order confirmation" },
      { src: "images/projects/earsound/05.jpg", caption: "2023: feedback form" },
      { src: "images/projects/earsound/06.jpg", caption: "2023: about us" },
      { src: "images/projects/earsound/07.jpg", caption: "2023: hand-written HTML with Bootstrap" }
    ]
  },
  {
    id: "win11-app",
    title: "Windows 11 Help App",
    category: "design",
    year: "2023",
    place: "ITE · User Experience Development",
    role: "UX designer",
    colors: ["#0284c7", "#38bdf8"],
    cardSummary: "A 28-screen prototype for troubleshooting Windows 11.",
    summary: "A 28-screen interactive prototype that guides users through common Windows 11 fixes, with tips drawn from my own troubleshooting.",
    stack: ["Adobe XD", "Prototyping", "UX Design"],
    preview: { video: true, note: "A recorded walkthrough of the interactive Adobe XD prototype (28 screens).", versions: [{ label: "Walkthrough", url: "https://www.youtube-nocookie.com/embed/dpcMFYIhD8I", open: "https://www.youtube.com/watch?v=dpcMFYIhD8I" }] },
    links: [{ label: "Watch the walkthrough", url: "https://www.youtube.com/watch?v=dpcMFYIhD8I" }],
    stats: [
      { value: "28", label: "Screens" },
      { value: "4", label: "Tutorials" },
      { value: "6", label: "Tool guides" }
    ],
    problem: "Many Windows 11 users get stuck on common issues, such as failed updates and lost files, and don't know where to start.",
    solution: "A help app prototype with step-by-step tutorials, quick tips and recommended third-party tools, all drawn from fixes I'd used myself.",
    contributions: [
      "Designed 28 screens, including a splash flow, sign-in, home, tutorials, settings, security and contact.",
      "Wrote 4 main tutorials, 4 tip pages and 6 software introduction pages.",
      "Built an animated 5-screen splash sequence and a consistent blue design system."
    ],
    gallery: [
      { src: "images/projects/win11-app/01.jpg", caption: "Home screen with tutorials and tips" },
      { src: "images/projects/win11-app/02.jpg", caption: "Software guide: Glary Utilities" },
      { src: "images/projects/win11-app/03.jpg", caption: "Settings and profile screen" },
      { src: "images/projects/win11-app/04.jpg", caption: "Colour scheme for the prototype" }
    ]
  },
  {
    id: "anime-shirt-store",
    title: "Anime Shirt Store",
    category: "web",
    year: "2023",
    place: "ITE · Web Content Management",
    role: "Site administrator",
    colors: ["#db2777", "#f472b6"],
    cardSummary: "An anime apparel shop I set up in WordPress.",
    summary: "A WordPress e-commerce store for anime apparel, built and hosted on a local server.",
    stack: ["WordPress", "XAMPP", "WPForms", "CMS"],
    links: [],
    problem: "The module brief: create, edit and maintain a website on a local web server using a content management system.",
    solution: "An anime shirt store, a niche I care about personally, built on WordPress and running locally on XAMPP.",
    contributions: [
      "Set up WordPress on a local XAMPP server and managed the whole site.",
      "Built a shop page with product sorting, plus About Us and FAQ pages.",
      "Added a contact form with the WPForms plugin and footer navigation for long pages."
    ],
    gallery: [
      { src: "images/projects/anime-shirt-store/01.jpg", caption: "Home page" },
      { src: "images/projects/anime-shirt-store/02.jpg", caption: "Shop with product sorting" },
      { src: "images/projects/anime-shirt-store/03.jpg", caption: "Promotions" },
      { src: "images/projects/anime-shirt-store/04.jpg", caption: "About us" },
      { src: "images/projects/anime-shirt-store/05.jpg", caption: "Contact form (WPForms)" },
      { src: "images/projects/anime-shirt-store/06.jpg", caption: "FAQ" }
    ]
  },
  {
    id: "honkai-store",
    github: "https://github.com/Hub234JQ/Honkai-Impact-3rd-by-JQ",
    title: "Game Item Store",
    badge: "Fan concept",
    category: "web",
    year: "2022",
    place: "ITE · Web Development Essentials",
    role: "Main developer",
    colors: ["#f59e0b", "#ef4444"],
    cardSummary: "My first website, a fan-made Honkai Impact 3rd item shop.",
    summary: "My first web project: a fan-made in-game item store inspired by Honkai Impact 3rd.",
    stack: ["HTML", "CSS", "Adobe Dreamweaver"],
    preview: { note: "Switch between my 2026 refresh and the original 2022 version. Both are live. Hover things for the easter eggs.", versions: [{ label: "2026 refresh", url: "https://hub234jq.github.io/Honkai-Impact-3rd-by-JQ/" }, { label: "Original 2022", url: "https://hub234jq.github.io/Honkai-Impact-3rd-by-JQ/original-2022/" }] },
    links: [{ label: "Visit site", url: "https://hub234jq.github.io/Honkai-Impact-3rd-by-JQ/" }, { label: "Original 2022 version", url: "https://hub234jq.github.io/Honkai-Impact-3rd-by-JQ/original-2022/" }],
    problem: "My first web module: build a multi-page website from scratch. I chose a game I loved so I could be as creative as I wanted.",
    solution: "A store for in-game materials and characters, with plenty of hover animation, built in Dreamweaver using HTML and external CSS.",
    contributions: [
      "Built the full site in HTML and CSS, with shared navigation and a shared footer.",
      "Added hover animations throughout the product pages."
    ],
    note: "An unofficial fan project for learning, not affiliated with HoYoverse. In 2026 I gave it a modern refresh: a responsive layout, a dark game-launcher theme and a live crystal total, with all the original jokes and easter eggs kept.",
    gallery: [
      { src: "images/projects/honkai-store/01.jpg", caption: "Home page (2026 refresh)" },
      { src: "images/projects/honkai-store/02.jpg", caption: "Products page: rarity-coloured item cards" },
      { src: "images/projects/honkai-store/03.jpg", caption: "About us page" },
      { src: "images/projects/honkai-store/04.jpg", caption: "Contact page with map and office photos" },
      { src: "images/projects/honkai-store/05.jpg", caption: "Hand-written CSS with hover animations" }
    ]
  },
  {
    id: "media",
    title: "Video & Promo Work",
    category: "design",
    year: "2022",
    place: "ITE · Digital Media / Video Social Media",
    role: "Videographer & editor",
    colors: ["#ea580c", "#facc15"],
    cardSummary: "Speaker and laptop commercials I filmed and edited.",
    summary: "Product commercials and short-form videos, including a speaker ad and a gaming laptop promo.",
    stack: ["Adobe Premiere Rush", "Photoshop", "Lightroom Classic"],
    preview: { video: true, phone: true, note: "Four short videos I shot and edited. Pick one to play it here.", versions: [
      { label: "Speaker ad", url: "https://www.youtube-nocookie.com/embed/iszwpKTbllY", open: "https://youtube.com/shorts/iszwpKTbllY" },
      { label: "Laptop vs PC", url: "https://www.youtube-nocookie.com/embed/8YQ3ndTywQ8", open: "https://youtube.com/shorts/8YQ3ndTywQ8" },
      { label: "Skateboard", url: "https://www.youtube-nocookie.com/embed/SBcfgFshKmg", open: "https://youtube.com/shorts/SBcfgFshKmg" },
      { label: "Kickboxing", url: "https://www.youtube-nocookie.com/embed/MmBxytuRvEs", open: "https://youtube.com/shorts/MmBxytuRvEs" }] },
    links: [
      { label: "Speaker commercial", url: "https://youtube.com/shorts/iszwpKTbllY" },
      { label: "Laptop vs PC vs mobile", url: "https://youtube.com/shorts/8YQ3ndTywQ8" },
      { label: "Skateboard reframe", url: "https://youtube.com/shorts/SBcfgFshKmg" },
      { label: "Kickboxing short", url: "https://youtube.com/shorts/MmBxytuRvEs" }
    ],
    problem: "In my Digital Media modules, I learned to plan, shoot and edit short promotional content.",
    solution: "A set of short-form videos and promos, shot on my phone and laptop and edited with Adobe tools.",
    contributions: [
      "Shot and edited a promo video for my own gaming laptop, plus a speaker commercial.",
      "Made a Lightroom slideshow of Chinatown and short-form edits using auto-reframe and pan-and-zoom."
    ],
    gallery: [
      { src: "images/projects/media/01.jpg", caption: "Speaker commercial" },
      { src: "images/projects/media/02.jpg", caption: "Laptop vs PC vs mobile comparison" },
      { src: "images/projects/media/03.jpg", caption: "Skateboard edit with auto-reframe" },
      { src: "images/projects/media/04.jpg", caption: "Kickboxing short" }
    ]
  }
];
