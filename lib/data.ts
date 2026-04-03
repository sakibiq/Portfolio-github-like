export const profile = {
  name: "MASTERJUDAH",
  fullName: "Joshua Thadi",
  username: "JoshuaThadi",
  pronouns: "he/him",
  tagline: "Phantom Programmer | Incognito Coder.\nBehind the screen, beyond the scene.",
  location: "Asia / Remote",
  timezone: "UTC+5:30 (IST)",
  email: "joshua@example.com",
  github: "https://github.com/MASTERJUDAH",
  linkedin: "https://linkedin.com/in/joshuathadi",
  spotify: "https://open.spotify.com",
  youtube: "https://youtube.com",
  stats: { views: "2.1k", stars: 134, followers: 87 },
};

export const githubStats = {
  totalStars: 134,
  totalCommits: 847,
  totalPRs: 23,
  totalIssues: 11,
  contributedTo: 6,
};

export const languages = [
  { name: "Jupyter Notebook", pct: 34, color: "#f0883e" },
  { name: "JavaScript",       pct: 22, color: "#e3b341" },
  { name: "Python",           pct: 18, color: "#58a6ff" },
  { name: "HTML",             pct: 12, color: "#ff7b72" },
  { name: "CSS",              pct: 9,  color: "#bc8cff" },
  { name: "C++",              pct: 5,  color: "#3fb950" },
];

export const tools = [
  { icon: "🐍", label: "Python" },
  { icon: "⚡", label: "JavaScript" },
  { icon: "🔷", label: "TypeScript" },
  { icon: "⚛️", label: "React" },
  { icon: "▲",  label: "Next.js" },
  { icon: "🟢", label: "Node.js" },
  { icon: "🌐", label: "HTML" },
  { icon: "🎨", label: "CSS" },
  { icon: "💨", label: "Tailwind" },
  { icon: "🔧", label: "Git" },
  { icon: "🐙", label: "GitHub" },
  { icon: "🐳", label: "Docker" },
  { icon: "🍃", label: "MongoDB" },
  { icon: "🐬", label: "MySQL" },
  { icon: "☕", label: "Java" },
  { icon: "©️",  label: "C" },
  { icon: "➕", label: "C++" },
  { icon: "🔵", label: "C#" },
  { icon: "🟣", label: ".NET" },
  { icon: "🖼️", label: "Figma" },
  { icon: "💻", label: "VS Code" },
  { icon: "🐧", label: "Linux" },
];

export const repos = [
  {
    icon: "📚",
    name: "Data-Science",
    url: "https://github.com/MASTERJUDAH/Data-Science",
    desc: "IBM Data Science certification notes, assignments & projects. Data reveals hidden stories — this repo is where I listen.",
    lang: "Jupyter Notebook",
    langColor: "#f0883e",
    stars: 47,
    forks: 12,
  },
  {
    icon: "🤖",
    name: "Artificial-Intelligence",
    url: "https://github.com/MASTERJUDAH/Artificial-Intelligence",
    desc: "AI/ML experiments, intelligent systems, and model explorations. Where code begins to think and machines learn to see.",
    lang: "Python",
    langColor: "#58a6ff",
    stars: 61,
    forks: 8,
  },
];

export type BadgeStyle = "blue" | "green" | "orange" | "yellow" | "purple" | "pink";

export const badges: { label: string; style: BadgeStyle }[] = [
  { label: "C#",           style: "blue" },
  { label: "C++",          style: "green" },
  { label: "Java",         style: "orange" },
  { label: "JavaScript",   style: "yellow" },
  { label: "Python",       style: "blue" },
  { label: "Shell Script", style: "green" },
  { label: "Netlify",      style: "purple" },
  { label: ".NET",         style: "blue" },
  { label: "MySQL",        style: "orange" },
  { label: "Figma",        style: "pink" },
  { label: "Keras",        style: "orange" },
  { label: "PyTorch",      style: "orange" },
  { label: "Scikit-Learn", style: "blue" },
  { label: "SciPy",        style: "purple" },
  { label: "TensorFlow",   style: "orange" },
];

export const aboutPoints = [
  { text: "Currently sharpening my", accent: "programming fundamentals", end: " and software engineering skills every single day" },
  { text: "Building expertise in", accent: ".NET / MVC", end: " architecture and enterprise application patterns" },
  { text: "Fluent in", accent: "Python and SQL", end: " — the backbone of data-driven thinking" },
  { text: "Deep interest in", accent: "AI, ML, Deep Learning, Data Science, Automation", end: " and Blockchain" },
  { text: "Long-term growth mindset — building skills that compound over decades, not days", accent: "", end: "" },
  { text: "I only like perfection.", accent: "", end: "", italic: true },
];
