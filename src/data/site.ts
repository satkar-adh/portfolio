// All the text on the site lives in this file.

export type Project = {
  name: string
  summary: string
  points?: string[]
  tech: string[]
  role: string
  links?: { text: string; href: string }[]
  image?: { src: string; alt: string }
  video?: { src: string; poster: string; label: string }
}

export const SITE = {
  name: "Satkar Adhikary",
  title: "Full-Stack Developer",
  tagline: "I build web platforms, AI tools and the servers they run on.",
  description:
    "Satkar Adhikary is a full-stack developer in Kathmandu, Nepal, working with TypeScript, React, PostgreSQL, Cloudflare and AWS.",
  cv: "/Satkar_Adhikary_CV.pdf",
}

export const NAV = [
  { text: "About", href: "#about" },
  { text: "Work", href: "#work" },
  { text: "Projects", href: "#projects" },
  { text: "College", href: "#college" },
  { text: "Contact", href: "#contact" },
]

export const SOCIALS = [
  { name: "Email", icon: "email", text: "satkaradh2@gmail.com", href: "mailto:satkaradh2@gmail.com" },
  { name: "GitHub", icon: "github", text: "satkar-adh", href: "https://github.com/satkar-adh" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    text: "satkar-adhikary",
    href: "https://www.linkedin.com/in/satkar-adhikary-812194208/",
  },
]

export const ABOUT = [
  "I'm a full-stack developer based in Kathmandu. I joined Binaytara, a US oncology nonprofit, as its first engineering hire, and have overseen projects there through the whole development lifecycle: planning, building, deploying and keeping them running.",
  "Most of my work is TypeScript, React and PostgreSQL on Cloudflare and AWS. Lately a lot of it is AI tooling, such as MCP servers that let people get work done by asking for it.",
  "Outside work I build things I want to use: a market analytics app for Nepal's stock exchange, browser extensions, and a pipeline that makes animated videos.",
]

export const STACK = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "C/C++"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Remotion", "Browser extensions"] },
  { label: "Backend & data", items: ["Node.js", "Cloudflare Workers", "PostgreSQL", "TimescaleDB", "MongoDB"] },
  { label: "AI", items: ["MCP servers", "LLM APIs", "RAG", "LangChain"] },
  { label: "Infrastructure", items: ["Nginx", "AWS EC2 & S3", "VPS hosting", "Docker", "GitHub Actions", "Bash"] },
]

export const WORK = {
  company: "Binaytara",
  role: "Full-Stack Developer · First engineering hire",
  dates: "Jan 2024 – Present",
  place: "Bellevue, WA (remote from Kathmandu)",
  intro:
    "Binaytara runs oncology conferences and medical education. As the first engineer I oversaw the full development lifecycle of its in-house products, and still build and run them with the team that grew around them.",
  link: { text: "conference.binaytara.org", href: "https://conference.binaytara.org" },
  items: [
    {
      name: "Conference & learning platform",
      note: "Team project",
      text: "Conferences, courses, certificates and credits for healthcare professionals. My work includes AI video presenters, faculty planning, natural-language reports and Salesforce sync.",
      tech: ["React", "Cloudflare Workers", "PostgreSQL"],
    },
    {
      name: "Email campaign platform",
      note: "Main developer",
      text: "A drag-and-drop email builder with audience segments, scheduled sends and drip sequences triggered by events in other products. It also writes AI-assisted reports.",
      tech: ["React", "Cloudflare Queues", "Drizzle", "SendGrid"],
    },
    {
      name: "MCP server",
      note: "Sole developer",
      text: "Around 50 tools that let an AI assistant answer questions and do admin work across the learning, abstract and journal platforms, using each person's own permissions.",
      tech: ["TypeScript", "Model Context Protocol", "OAuth"],
    },
    {
      name: "OncoBlast",
      note: "Main admin panel developer",
      text: "A game-based oncology learning app. I built most of the admin panel, worked on the API, and added features such as the daily question to the mobile app.",
      tech: ["Next.js", "Cloudflare Workers", "Flutter"],
    },
    {
      name: "Servers & deployment",
      note: "Infrastructure",
      text: "An Nginx server on AWS EC2 for what doesn't fit on Cloudflare, such as the Strapi CMS. I set up hosting, S3 buckets and the scripts that sync, build and restart apps on each deploy.",
      tech: ["Nginx", "AWS EC2", "S3", "Bash", "Strapi"],
    },
  ],
}

export const FREELANCE = {
  role: "Freelance Full-Stack Developer",
  dates: "Oct – Dec 2024",
  kind: "Part-time contract · Remote",
  text: "Built a client's web application from scratch in React, including the backend APIs, and deployed it on AWS.",
}

export const FEATURED: Project[] = [
  {
    name: "Taraju",
    summary:
      "Market analytics for Nepal's stock exchange, gold and silver. It weighs the case for a trade against its costs and risks.",
    points: [
      "15 years of price history loaded by scheduled jobs",
      "Live markets, a stock screener and a goal planner",
    ],
    tech: ["Next.js", "Python", "TimescaleDB", "Docker"],
    role: "Solo project",
    image: { src: "/images/taraju.jpg", alt: "Taraju precious metals page comparing gold prices in Nepal with the world price" },
  },
  {
    name: "auto-vid",
    summary:
      "Send a topic on Telegram and get back a narrated, animated short, ready to post to YouTube, TikTok and Facebook.",
    points: [
      "An LLM writes the script and every visual is timed to the voiceover",
      "Runs on a Cloudflare Worker and GitHub Actions, with no server to manage",
    ],
    tech: ["TypeScript", "Remotion", "Cloudflare Workers", "GitHub Actions"],
    role: "Joint project",
    video: { src: "/video/auto-vid.mp4", poster: "/images/auto-vid.jpg", label: "A short video made by auto-vid" },
  },
  {
    name: "Ripple",
    summary:
      "A Chrome extension for two people. Send a line, a doodle or a voice note, and it washes across whatever page the other person is on.",
    points: ["End-to-end encrypted: the relay only sees ciphertext", "Published on the Chrome Web Store"],
    tech: ["JavaScript", "WebSockets", "Cloudflare Workers"],
    role: "Joint project",
    links: [
      {
        text: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/ripple/iidlbjcldfnipnaamlhjbllchpdegmao",
      },
    ],
    image: { src: "/images/ripple.jpg", alt: "A Ripple message arriving as a wave across a web page" },
  },
  {
    name: "UniPiP",
    summary: "A browser extension that pops a video call out into a small window floating over every other app.",
    points: ["Reuses the call's live stream, so nothing is recorded or re-encoded", "Builds for Chrome and Firefox"],
    tech: ["TypeScript", "WebRTC", "Document Picture-in-Picture"],
    role: "Solo project",
    image: { src: "/images/unipip.jpg", alt: "A video call floating over a code editor" },
  },
]

export const MORE: Project[] = [
  {
    name: "pdf-lover",
    summary:
      "Turns untagged PDFs into accessible PDF/UA files. In the latest benchmark, 210 of 298 real-world documents passed. I also set up its VPS.",
    tech: ["TypeScript", "veraPDF", "VPS"],
    role: "Joint project",
  },
  {
    name: "job-scout",
    summary: "Ranks remote jobs against your resume and explains each match, then helps fill in the application.",
    tech: ["Cloudflare Workers", "D1", "Claude API"],
    role: "Solo project",
  },
  {
    name: "Odd Towns",
    summary: "Generates animated 3D story shorts: an LLM designs the town and writes the script, then every character gets a voice.",
    tech: ["Remotion", "Three.js", "Edge TTS"],
    role: "Joint project",
  },
  {
    name: "Uthi Ki Laat",
    summary: "A 3D online party game where the player who takes the fewest kicks wins. I worked on maps, modes, bots and sound.",
    tech: ["Godot", "GDScript", "WebRTC"],
    role: "Joint project",
  },
]

export const COLLEGE = {
  school: "IOE Pulchowk Campus",
  degree: "Bachelor's in Computer Engineering",
  dates: "2019 – 2023",
  note: "Built with classmates as course and team projects.",
  projects: [
    {
      name: "3D models with Gaussian Splatting",
      text: "Turns photos of a scene into a high-quality 3D model.",
      tech: "Python, PyTorch, CUDA",
      href: "https://github.com/satkar-adh/Gaussian-Splatting",
    },
    {
      name: "Online Examination System",
      text: "Timed exams with teacher and student panels and a locked-down kiosk mode.",
      tech: "Django",
      href: "https://github.com/Pra1tik/OES",
    },
    {
      name: "Algorithm visualizer",
      text: "Shows five sorting algorithms and A* pathfinding step by step.",
      tech: "C++, SDL2",
      href: "https://github.com/satkar-adh/DSA_PROJECT",
    },
    {
      name: "SDL game",
      text: "A 2D game with levels, enemies and menus, built without an engine.",
      tech: "C++, SDL2",
      href: "https://github.com/Pra1tik/SDL-Game",
    },
    {
      name: "ICTC inventory system",
      text: "Tracks equipment by floor, room and category for a campus building.",
      tech: "Django, PostgreSQL",
      href: "https://github.com/s1sayoush/ICTC",
    },
  ],
}
