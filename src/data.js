// All the words, links and pictures on the site live in this file.

export const profile = {
  name: 'Arush Khasru',
  email: 'contact@arushkhasru.me',
  github: 'https://github.com/ArushKhasru',
  githubUsername: 'ArushKhasru',
  linkedin: 'https://linkedin.com/in/arush-khasru',
  x: 'https://x.com/khasruaru',
  booking: 'https://cal.com/arush-khasru-dfndja/quick-chat?overlayCalendar=true',
  sponsors: 'https://github.com/sponsors/ArushKhasru',
  cv: '/Arush_CV.pdf',
  // The roles you want, for example 'full-stack or AI engineer roles'.
  // The 'Looking for' line on the About page stays hidden while this is empty.
  lookingFor: '',
}

export const highlights = [
  { title: 'AI Trainer', detail: 'Handshake AI Fellowship, since July 2026' },
  { title: 'UGC NET qualified', detail: 'Computer Science, December 2025' },
  { title: 'MCA', detail: 'Central University of Himachal Pradesh, 2024–2026' },
]

const cuhp = {
  demo: 'https://cuhp-devs-web-pi.vercel.app/',
  github: 'https://github.com/ArushKhasru/cuhp-devs',
}
const socratic = {
  demo: 'https://socratic-ai-web-one.vercel.app/',
  github: 'https://github.com/ArushKhasru/Socratic_AI',
}

export const featured = [
  {
    name: 'CUHP Devs',
    image: { src: '/images/cuhp-home.jpg', alt: 'CUHP Devs home page, with its eagle logo drawn in dots' },
    summary:
      'A team-built coding community for university students. I worked on sign-in and onboarding, and fixed login state that differed between pages.',
    tech: 'Next.js, Express, MongoDB',
    links: [
      { label: 'Live demo', href: cuhp.demo },
      { label: 'GitHub', href: cuhp.github },
    ],
  },
  {
    name: 'Socratic AI',
    image: { src: '/images/socratic-home.jpg', alt: 'Socratic AI home page' },
    summary:
      'A team-built tutor that guides students with questions instead of answers. I built the chat workflows and saved conversation history.',
    tech: 'Next.js, FastAPI, Groq',
    links: [
      { label: 'Live demo', href: socratic.demo },
      { label: 'GitHub', href: socratic.github },
    ],
  },
]

// The first project is shown large. A project without an image shows as text only.
export const projects = [
  {
    name: 'CUHP Devs',
    image: {
      src: '/images/cuhp-signin.jpg',
      alt: 'CUHP Devs sign-in page, which accepts a student ID or email',
    },
    summary: 'A team-built developer community where university students practise coding together.',
    work: [
      'Built sign-in with email or student ID.',
      'Fixed login, logout and user state that didn’t match between pages.',
      'Connected profile setup to the API and shared state.',
    ],
    tech: 'Next.js, TypeScript, Express, MongoDB, Zustand, Socket.IO',
    links: [
      { label: 'Live demo', href: cuhp.demo },
      { label: 'GitHub', href: cuhp.github },
    ],
  },
  {
    name: 'Headwind',
    image: {
      src: '/images/headwind.jpg',
      alt: 'Headwind recommending a truck route from Dallas to Denver, with a map, route table and hourly chart',
    },
    summary:
      'A trip planner that checks truck routes against the weather they will meet, then recommends one.',
    work: [
      'Works out when the truck reaches each checkpoint and reads the forecast for that place and hour.',
      'Rates wind, rain and snow risk, taking the truck’s load into account.',
      'Gives the reason behind every recommendation.',
    ],
    tech: 'React, TypeScript, MapLibre, Django, Cloudflare Workers, TomTom and Open-Meteo APIs',
    note: 'The demo’s server sleeps when idle, so the first plan can take up to a minute.',
    links: [
      { label: 'Live demo', href: 'https://headwind-1.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ArushKhasru/headwind' },
    ],
  },
  {
    name: 'Socratic AI',
    image: {
      src: '/images/socratic-learn.jpg',
      alt: 'Socratic AI learning page with maths, physics and chemistry sessions',
    },
    summary: 'A team-built tutor that guides students with questions instead of giving answers.',
    work: [
      'Built the chat, from the web app through to the AI service.',
      'Saved conversation history.',
      'Handled expired sessions and AI-service failures with clear errors.',
    ],
    tech: 'Next.js, TypeScript, Express, FastAPI, MongoDB, Groq',
    links: [
      { label: 'Live demo', href: socratic.demo },
      { label: 'GitHub', href: socratic.github },
    ],
  },
  {
    name: 'OpenEnv Bug Triage',
    image: {
      src: '/images/openenv.jpg',
      alt: 'OpenEnv Bug Triage runner with task, metrics and action controls',
    },
    summary: 'A repeatable test environment that measures how well AI agents sort bug reports.',
    work: [
      'Covers classification, assignment, duplicates and escalation, at three difficulty levels.',
      'Scores each run automatically, with tests for the API and score limits.',
    ],
    tech: 'Python, FastAPI, Pydantic, Docker, pytest',
    note: 'The demo sleeps when idle, so it can take a moment to load.',
    links: [
      { label: 'Live demo', href: 'https://huggingface.co/spaces/TheOnlyKaks/my-env' },
      { label: 'GitHub', href: 'https://github.com/ArushKhasru/openenv_bug_triage' },
    ],
  },
  {
    name: 'BakBak 2.0',
    // To add a picture, save it as public/images/bakbak.jpg and add:
    // image: { src: '/images/bakbak.jpg', alt: 'BakBak 2.0 chat window' },
    summary: 'Real-time community chat and direct messages, with secure sign-in.',
    tech: 'Next.js, React, Clerk, Stream Chat, Tailwind CSS',
    links: [
      { label: 'Live demo', href: 'https://bak-bak-2-0.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ArushKhasru/BakBak-2.0' },
    ],
  },
  {
    name: 'perky',
    commands: ['npm i -g perky', 'perky ask "…"', 'perky explain package.json', 'perky summarize app.log'],
    summary:
      'A command-line assistant that opens your projects, starts your dev services and explains code with Gemini or OpenAI.',
    tech: 'Node.js, Commander',
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/perky' },
      { label: 'GitHub', href: 'https://github.com/ArushKhasru/perky' },
    ],
  },
]

export const openSource = {
  // What each merged pull request did. New ones appear on the page by themselves,
  // with GitHub's title and first paragraph, until you write about them here.
  // This list is also what shows while GitHub loads, or if it can't be reached.
  pullRequests: [
    {
      repository: 'voxgig/sdkgen',
      number: 193,
      mergedAt: '2026-10-02',
      title: 'C# clients that rejected empty settings',
      summary:
        'sdkgen generates client libraries for APIs. In its C# output, setting an option such as the API key to null caused an error instead of using the default value. I fixed the C# code so the default is used.',
      detail:
        'I also added tests that check for the same behaviour in C#, TypeScript and JavaScript, and sent a matching fix to the library this code comes from.',
      tech: 'C#, TypeScript, regression testing',
    },
    {
      repository: 'voxgig/sdkgen',
      number: 194,
      mergedAt: '2026-10-02',
      title: 'A dependency nobody was told about',
      summary:
        'One sdkgen feature needs a second package, docgen, but the project never declared it. I listed it as optional with a minimum version, so npm now rejects a copy that is too old, and projects that don’t need it can leave it out.',
      detail: 'Tests cover all three cases: not installed, new enough and too old.',
      tech: 'npm, TypeScript, testing',
    },
    {
      repository: 'nesquena/hermes-webui',
      number: 7398,
      mergedAt: '2026-09-10',
      title: 'A chat that crashed before it started',
      summary:
        'Hermes WebUI treated some API credentials as plain text when they were really functions, so new chats failed on startup. I fixed how it recognises them, without ever running the credential itself.',
      detail:
        'I also added tests that reproduce the crash. 42 tests and 11 subtests passed across the affected areas.',
      tech: 'Python, agent caching, regression testing',
    },
    {
      repository: 'pchrysostomou/moirae',
      number: 42,
      mergedAt: '2026-09-01',
      title: 'A map from the Raft paper to the code',
      summary:
        'Moirae implements Raft, a method that keeps a group of servers in agreement. I added an index to its guide that links each section of the original research paper to the files that implement it.',
      detail:
        'Checking it against the paper turned up two behaviours that were never cited, and section numbers that came from a different edition.',
      tech: 'Distributed systems, documentation',
    },
    {
      repository: 'Lame-Coders/stringcast',
      number: 10,
      mergedAt: '2026-06-19',
      title: 'Windows support for an AI writing tool',
      summary:
        'Stringcast rewrites your text with AI when you type a short command. I added Windows support: it finds the app you are typing in, and stays out of apps running with higher permissions than its own.',
      detail:
        'If something fails, your clipboard is now put back as it was. Longer commands wait until you finish typing. I also wrote the Windows guide.',
      tech: 'Rust, Windows API',
    },
    {
      repository: 'Yugo206/Terminal-Arcade',
      number: 76,
      mergedAt: '2026-06-18',
      title: 'A treasure chest game',
      summary:
        'A game for the terminal with four kinds of chest and 18 possible outcomes, from legendary items to traps that cost you health.',
      detail: 'It includes a shop for keys and healing, and chests that open in animated text art.',
      tech: 'Python',
    },
    {
      repository: 'Yugo206/Terminal-Arcade',
      number: 80,
      mergedAt: '2026-06-18',
      title: 'A fake loading screen game',
      summary:
        'A joke loading screen for tasks like “Searching for Motivation”, with a progress bar that stalls and more than 20 ways to fail.',
      detail: 'You can enter your own task and pick a speed, down to a 56k dial-up connection.',
      tech: 'Python',
    },
    {
      repository: 'lingdojo/kana-dojo',
      number: 20573,
      mergedAt: '2026-06-13',
      title: 'A line in the community notes',
      summary: 'A small first contribution: I added a line to the project’s community notes.',
      tech: 'Documentation',
    },
  ],
  // Repositories left out of the list.
  excludedRepositories: ['cuhp-devs', 'agency-ai'],
}

export const experience = {
  work: [
    {
      when: 'Jul 2026 – now',
      title: 'AI Trainer',
      place: 'Handshake AI Fellowship. Freelance, remote.',
      points: [
        'Write and test specialist prompts that check a model’s reasoning, accuracy and ability to follow instructions.',
        'Review AI answers and give structured feedback for model evaluation.',
        'Research and fact-check to keep evaluations reliable.',
      ],
    },
  ],
  education: [
    {
      when: '2024 – 2026',
      title: 'Master of Computer Applications (MCA)',
      place: 'Central University of Himachal Pradesh',
    },
    {
      when: '2021 – 2024',
      title: 'B.Sc. in Physics, Computer Science and Mathematics',
      place: 'Govt. PG College, Una (affiliated to HPU Shimla)',
    },
  ],
  exams: [
    {
      when: 'December 2025',
      title: 'UGC NET, Computer Science',
      place: 'Eligible for Assistant Professor posts and PhD admission in India.',
    },
  ],
}

export const skills = [
  {
    group: 'Languages',
    items: 'TypeScript, JavaScript, Python, SQL, C',
    usedIn: ['Headwind', 'CUHP Devs', 'Socratic AI', 'OpenEnv Bug Triage'],
  },
  {
    group: 'Frontend',
    items: 'React, Next.js, Tailwind CSS, Redux, Zustand, Vite',
    usedIn: ['Headwind', 'CUHP Devs', 'Socratic AI', 'BakBak 2.0'],
  },
  {
    group: 'Backend',
    items: 'Node.js, Express, FastAPI, Django, Socket.IO, REST APIs, JWT sign-in',
    usedIn: ['Headwind', 'CUHP Devs', 'Socratic AI', 'OpenEnv Bug Triage'],
  },
  { group: 'Databases', items: 'MongoDB, MySQL', usedIn: ['CUHP Devs', 'Socratic AI'] },
  {
    group: 'AI',
    items: 'Model evaluation, prompt design, Groq, Gemini and OpenAI APIs',
    usedIn: ['Handshake AI', 'Socratic AI', 'perky'],
  },
  {
    group: 'Cloud and tools',
    items: 'Docker, AWS EC2, Vercel, Render, Hugging Face Spaces, Git, Postman, Figma',
    usedIn: ['OpenEnv Bug Triage', 'CUHP Devs'],
  },
  { group: 'Coding assistants', items: 'Claude Code, Codex, Gemini CLI' },
  { group: 'Foundations', items: 'Data structures, algorithms, object-oriented programming' },
]
