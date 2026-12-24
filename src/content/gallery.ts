// Every project that has a visual "prop". Facts come from the brief and each repo's own docs.
// `repo` is set only for public repositories; otherwise `repoNote` says why there is no link.

export const categories = ['All', 'Agents & MCP', 'Vision & Edge', 'Research', 'Products'] as const
export type Category = Exclude<(typeof categories)[number], 'All'>

export type PropKind =
  | 'sap' | 'aurum' | 'edge' | 'swarm' | 'astra' | 'pose' | 'vms' | 'notes' | 'skill'
  | 'mssql' | 'arch' | 'qnn' | 'plateau' | 'code' | 'calendar' | 'travel' | 'aqi'

export type GalleryProject = {
  id: string
  title: string
  category: Category
  text: string
  tags: string[]
  prop: PropKind
  repo?: string
  repoNote?: string
  /** Slug of the full case study, if there is one. */
  caseSlug?: string
}

const gh = (name: string) => `https://github.com/Shreyas-cpu/${name}`

export const gallery: GalleryProject[] = [
  { id: 'sap', title: 'SAP·MCP Gateway', category: 'Agents & MCP', prop: 'sap', caseSlug: 'sap-mcp-gateway', repo: gh('SAP-ERP-MCP-System'),
    text: 'An LLM works with SAP ERP data through approved MCP tools only.', tags: ['MCP', 'SAP BTP', 'OData'] },
  { id: 'aurum', title: 'AURUM', category: 'Agents & MCP', prop: 'aurum', caseSlug: 'aurum', repo: gh('AURUM'),
    text: 'Triage, hospital capacity and ambulance routing for emergencies.', tags: ['XGBoost', 'OR-Tools', 'OSRM'] },
  { id: 'edgeguard', title: 'EdgeGuard-AI', category: 'Vision & Edge', prop: 'edge', caseSlug: 'edgeguard-ai', repoNote: 'Honors research · repo not public',
    text: 'Three agents on a phone NPU that cut off threats with no cloud.', tags: ['TinyML', 'Android'] },
  { id: 'synapse', title: 'SYNAPSE-SWARM', category: 'Agents & MCP', prop: 'swarm', repo: gh('Self-Improving-Multi-Agentic-System---SYNAPSE-SWARM'),
    text: 'Agents that turn their own failures into rules the whole system keeps.', tags: ['Multi-agent', 'LLMs'] },
  { id: 'skill-finder', title: 'skill-finder', category: 'Agents & MCP', prop: 'skill', repo: gh('skill-finder'),
    text: 'An agent skill that searches the registries for other skills, ranks them and installs your pick.', tags: ['Python', 'Agent skills'] },
  { id: 'mssql', title: 'MSSQL MCP Gateway', category: 'Agents & MCP', prop: 'mssql', repo: gh('MSSQL-MCP-Gateway'),
    text: 'SQL Server for AI assistants: read-only safety lock, audit trail and a live dashboard.', tags: ['MCP', 'SQL Server', 'SSE'] },
  { id: 'arch', title: 'Arch Agent Orchestrator', category: 'Agents & MCP', prop: 'arch', repo: gh('arch-agent-orchestrator'),
    text: 'Delegates Arch Linux workstation tasks to subagents behind a safety guardrail.', tags: ['Linux', 'Multi-agent'] },
  { id: 'astra', title: 'AstraAssist', category: 'Vision & Edge', prop: 'astra', repoNote: 'Hackathon build · repo not public',
    text: 'An offline assistant that watches astronauts run experiments and speaks up.', tags: ['Ollama', 'RAG', 'FastAPI'] },
  { id: '4d-humans', title: '4D-Humans-Realtime', category: 'Vision & Edge', prop: 'pose', repo: gh('4D-Humans-Realtime'),
    text: 'Live 3D human mesh recovery, built on 4D-Humans (HMR 2.0).', tags: ['PyTorch', 'YOLOv8', 'OpenCV'] },
  { id: 'qvc', title: 'Quantum Variational Classifier', category: 'Research', prop: 'qnn', repo: gh('QNN-Qunatum-Neural-Network-Simulations'),
    text: 'A hybrid quantum-classical binary classifier with a circuit and inference dashboard.', tags: ['Qiskit', 'Streamlit'] },
  { id: 'qnn-research', title: 'QNN Research Suite', category: 'Research', prop: 'plateau', repo: gh('quantum_neural_network_research'),
    text: 'Benchmarks quantum against classical models and probes barren plateaus and noise.', tags: ['PyTorch', 'PQC'] },
  { id: 'aqi', title: 'Air Quality Forecasting', category: 'Research', prop: 'aqi', repo: gh('RT-AQI'),
    text: 'LSTM forecasting of the air quality index.', tags: ['LSTM', 'Python'] },
  { id: 'cal', title: 'CalTriage-Env', category: 'Research', prop: 'calendar', repo: gh('cal_triage_env'),
    text: 'A reinforcement learning environment where an agent untangles clashing meetings.', tags: ['OpenEnv', 'RL', 'Docker'] },
  { id: 'codeaura', title: 'Codebase Intelligence Agent', category: 'Products', prop: 'code', repo: gh('Team-Aura---Codebase-Intelligence-Agent'),
    text: 'Point it at a GitHub repo and get its structure, entry points and dependency graph.', tags: ['Gemini', 'React', 'Node.js'] },
  { id: 'skyvoyage', title: 'SkyVoyage AI', category: 'Products', prop: 'travel', repo: gh('End-to-End-travel-bot'),
    text: 'A conversational travel assistant that plans flights, stays and transfers.', tags: ['TypeScript', 'Chat'] },
  { id: 'vigil', title: 'VIGIL VMS', category: 'Products', prop: 'vms', repoNote: 'Client delivery · private',
    text: 'WhatsApp-first, QR-powered visitor management for commercial buildings.', tags: ['React', 'Node.js', 'PostgreSQL'] },
  { id: 'notesphere', title: 'NoteSphere', category: 'Products', prop: 'notes', repoNote: 'Team project · private',
    text: 'A full-stack AI notes app.', tags: ['Next.js', 'Firebase', 'Gemini'] },
]

export const getProject = (id: string) => gallery.find((p) => p.id === id)!
export const getByCase = (slug: string) => gallery.find((p) => p.caseSlug === slug)
