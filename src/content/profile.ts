// Source of truth: shreyas-portfolio-brief.txt + resume.
// Anything marked TODO(confirm) is unverified. Fix the value, then delete the comment.
// Never add: phone number, DOB, PRN, school marks, address, family details.

export const profile = {
  name: 'Shreyas Mudholkar',
  firstName: 'Shreyas',
  lastName: 'Mudholkar',
  initials: 'SM',
  role: 'AI Engineer · Multi-agent systems · MCP',
  headline: {
    // Rendered in the hero; `highlight` gets the accent marker sweep.
    lead: 'I build AI agents that do',
    highlight: 'real work',
    tail: '— dispatching ambulances, talking to SAP, and guarding phones on-device.',
  },
  location: 'Chhatrapati Sambhajinagar, India',
  availability: 'Open to roles · Anywhere in India or remote',
  timezone: 'Asia/Kolkata',
  resumePath: '/resume/Shreyas_Resume.pdf',
  contact: {
    email: 'shreyasmudholkar12345@gmail.com',
    github: 'https://github.com/Shreyas-cpu',
    // TODO(confirm): brief marks LinkedIn as [CONFIRM]; URL taken from the resume.
    linkedin: 'https://www.linkedin.com/in/shreyasmudholkar',
  },
} as const

export const manifesto =
  "I'm a final-year computer science student who builds AI that has to work outside a demo. At ETZEL I take client projects from the founder and own them end to end — including a gateway that lets an LLM work with live SAP data without being able to go rogue. Outside work, I build multi-agent systems for Indian infrastructure: emergency dispatch, on-device security, and offline assistants for space missions."

// Words in the manifesto that light up in the accent colour while scrubbing.
export const manifestoAccents = ['outside', 'demo.', 'live', 'SAP', 'rogue.', 'multi-agent', 'Indian', 'infrastructure:']

export const stats = [
  { value: 25, suffix: '+', label: 'Hackathons' },
  { value: 5, suffix: '+', label: 'Wins & national finals' },
  { value: 6, suffix: '+', label: 'Products shipped at ETZEL' },
  { value: 1000, suffix: '+', label: 'Community members' },
  // TODO(confirm): brief notes some records show 8.05; 8.62 matches the resume.
  { value: 8.62, decimals: 2, suffix: '', label: 'CGPA out of 10' },
] as const

export const education = {
  school: 'Jawaharlal Nehru Engineering College, MGM University',
  short: 'JNEC · MGM University',
  city: 'Chhatrapati Sambhajinagar',
  degree: 'B.Tech, Computer Science & Engineering',
  graduating: 'May 2027',
  cgpa: '8.62 / 10', // TODO(confirm): see stats note
  extras: ['Minor in AI & ML', 'CSE Honors with Research'],
} as const

export type Experience = {
  company: string
  role: string
  dates: string
  summary: string
  points: readonly string[]
  current?: boolean
}

export const experience: readonly Experience[] = [
  {
    company: 'ETZEL IT Solutions & Consultancy',
    role: "Software Engineering Intern · Founder's Intern",
    // TODO(confirm): records show both "May–Sept 2026" and "June–Dec 2026".
    dates: '2026',
    current: true,
    summary: 'I work directly under the founder. Client projects come to me and I own them end to end.',
    points: [
      'Shipped 6+ industry-ready products that are running today, including Easy HR and SAP-BTP-MCP integration servers.',
      'Built the SAP·MCP Intelligence Gateway: SAP ERP data reaches an LLM only through authenticated, approved tools.',
      'Solved the hard part — governance. The model can’t act freely or hallucinate writes on live SAP data.',
    ],
  },
  {
    company: 'Indian Space Lab',
    role: 'Remote Aerospace Technical Trainee',
    dates: 'Feb – Apr 2026',
    summary: 'Data work during live drone flight tests.',
    points: ['Built Python pipelines that analysed drone telemetry while flight tests were running.'],
  },
  {
    company: 'Cognifyz Technologies',
    role: 'Full Stack Development Intern',
    dates: 'Jun – Jul 2025',
    summary: 'Enterprise web development.',
    points: ['Worked across the stack on enterprise web applications.'],
  },
]

export type Publication = {
  title: string
  detail: string
  venue: string
  status: string
  highlight?: boolean
  note?: string
}

export const research: readonly Publication[] = [
  {
    title: 'SeaQuel',
    detail: 'Analysis of oceanographic NetCDF data from Argo floats. With Prathmesh Waikar and Mohammad Ali Syed.',
    venue: 'IEEE PuneCon 2026',
    status: 'Accepted',
    highlight: true,
    note: 'Presenting in Pune · 18–20 Dec 2026',
  },
  {
    title: 'AURUM',
    detail: 'Multi-agent emergency medical dispatch — triage, routing and hospital capacity prediction.',
    venue: 'IEEE PuneCon 2026',
    // TODO(confirm): brief marks AURUM's submission status as [CONFIRM].
    status: 'Submitted',
  },
  {
    title: 'EdgeGuard-AI',
    detail: 'On-device, 3-agent mobile security for Snapdragon NPUs. Research Review III presented to the faculty council.',
    venue: 'CSE Honors with Research',
    status: 'In progress',
  },
  // TODO(confirm): "Research paper on the Perceptron" — add here if it should be listed.
]

export type Award = { result: string; event: string; project: string; win?: boolean }

export const awards: readonly Award[] = [
  { result: 'Winner · 1st place', event: 'GDG TechSprint 2025 — Multimodal AI', project: 'Led a research team on the Gemini API', win: true },
  { result: 'National Research Finalist', event: 'Anveshan 2025–26', project: 'Soil Sense', win: true },
  { result: 'National Finalist', event: 'Hacksagon 2026 · ABV-IIITM Gwalior', project: 'NexCheck', win: true },
  { result: 'National Finalist', event: 'CodeLite 2.0', project: 'AegisOps', win: true },
  { result: 'National Finalist', event: 'CodeQuest 2026 · 2,000+ applicants', project: 'OmniBrief AI', win: true },
  { result: 'Zonals', event: 'HackArena 2.0 · Mumbai', project: 'AURUM' },
  { result: 'Team EIDOS', event: 'Smart India Hackathon · SIH26174 (ISRO)', project: 'AstraAssist' },
  { result: 'Entry', event: 'Bharatiya Antariksh Hackathon 2025', project: 'Project Aura' },
  { result: 'Entry', event: 'Meta PyTorch Hackathon × Scaler', project: 'cal_triage_env' },
]

export type Role = { org: string; role: string; dates?: string; detail: string; stat?: string; statLabel?: string }

export const leadership: readonly Role[] = [
  { org: 'E-Summit 2026, JNEC', role: 'Led the summit', dates: 'Feb – Mar 2026', detail: 'Ran a cross-functional team end to end.', stat: '113', statLabel: 'member team' },
  { org: 'TEDxMGMU', role: 'Event Management & Documentation Head', dates: 'Jan – Mar 2026', detail: '64-member committee under TEDx licensing rules.', stat: '1,000+', statLabel: 'attendees' },
  { org: 'Blackbox AI Maverick Club', role: 'Administrator & Technical Head', detail: 'Grew an AI developer community from the ground up.', stat: '1,000+', statLabel: 'members' },
  { org: 'Google Student Ambassador', role: 'MGM University', dates: 'Aug 2025 – Aug 2026', detail: 'Ran technical study jams and campus campaigns.' },
  { org: 'E-Cell JNEC', role: 'Vice President & Event Management Head', detail: 'Earlier Research Head and Documentation Head.' },
  { org: 'IIT Bombay', role: 'College Connect Representative', detail: 'Techfest & Mood Indigo.' },
  { org: 'Unstop · MLSA · Kreo', role: 'Campus Ambassador', detail: 'Campus outreach for developer programmes.' },
]

export const conferences = ['MCP Dev Summit', 'KubeCon + CloudNativeCon', 'API Conf Pune'] as const

export const skills = [
  { group: 'AI / ML', items: ['PyTorch', 'TensorFlow Lite', 'OpenCV', 'ONNX', 'XGBoost', 'SHAP', 'LangGraph', 'Multi-agent systems', 'RAG', 'Ollama / local LLMs', 'Gemini API', 'TinyML'] },
  { group: 'Integration', items: ['Model Context Protocol', 'SAP BTP', 'OData'] },
  { group: 'Backend & Web', items: ['FastAPI', 'WebSockets', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'Firebase', 'Streamlit'] },
  { group: 'Optimisation & Geo', items: ['OR-Tools', 'PuLP', 'OSRM', 'Mapbox'] },
  { group: 'Mobile & Edge', items: ['Android NDK', 'eBPF', 'VpnService', 'Kotlin', 'Jetpack Compose', 'Edge Impulse'] },
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C', 'C++', 'Java', 'SQL', 'Bash'] },
  { group: 'Quantum & Tools', items: ['IBM Qiskit', 'Variational circuits', 'Git', 'Arch Linux', 'BDD testing'] },
] as const

export const certifications = [
  { name: 'Cloud Practitioner', issuer: 'AWS' },
  { name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'Data Science Professional', issuer: 'IBM' },
  { name: 'AI Foundations Associate 2025', issuer: 'Oracle Cloud' },
] as const

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
] as const
