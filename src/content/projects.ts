// Facts only from shreyas-portfolio-brief.txt. TODO(confirm) = unverified.

/** A node in an architecture diagram. `kind` decides the colour: ai = accent, data = --data. */
export type FlowNode = { label: string; sub?: string; kind: 'ai' | 'data' | 'guard' }

export type Metric = { value: string; label: string }

export type CaseStudy = {
  slug: string
  index: string
  title: string
  kicker: string
  oneLiner: string
  context: string
  role: string
  problem: string
  approach: { name: string; text: string }[]
  flow: FlowNode[]
  metrics: Metric[]
  stack: string[]
  tags: string[]
  links: { label: string; href: string }[]
  /** Short line shown under the card title on the home page. */
  outcome: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'sap-mcp-gateway',
    index: '01',
    title: 'SAP·MCP Intelligence Gateway',
    kicker: 'In production at ETZEL',
    oneLiner: 'Lets an LLM work with live SAP ERP data — and nothing it isn’t allowed to touch.',
    context: 'Built at ETZEL IT Solutions, where it runs in production.',
    role: 'Designed and built it end to end as the founder’s intern.',
    problem:
      'Companies want to ask their ERP questions in plain language and approve work from chat. But an LLM with open access to live SAP data is a liability: it can act freely, or hallucinate an action that writes to real records.',
    approach: [
      { name: 'OData on SAP BTP', text: 'SAP ERP data is reached only through OData APIs on SAP BTP — no direct database access.' },
      { name: 'MCP tool layer', text: 'Those APIs are exposed to the model as Model Context Protocol tools. The model can only call tools that are authenticated and approved.' },
      { name: 'Governance by design', text: 'No free-form actions and no hallucinated writes: if a tool doesn’t exist for it, the model can’t do it.' },
      { name: 'Real workflows', text: 'Workflow approvals, vendor lookups, inventory queries and purchase-order management.' },
    ],
    flow: [
      { label: 'LLM', sub: 'natural language', kind: 'ai' },
      { label: 'MCP server', sub: 'approved tools only', kind: 'guard' },
      { label: 'SAP BTP', sub: 'auth + routing', kind: 'data' },
      { label: 'OData APIs', sub: 'ERP data', kind: 'data' },
    ],
    metrics: [
      { value: 'Live', label: 'running in production' },
      { value: '4', label: 'workflow types: approvals, vendors, inventory, POs' },
      { value: '0', label: 'free-form writes allowed' },
    ],
    stack: ['Model Context Protocol', 'SAP BTP', 'OData', 'Python', 'LLM agents'],
    tags: ['MCP', 'SAP BTP', 'OData', 'Governance'],
    // TODO(confirm): brief says the repo is on GitHub as SAP_BTP_MCP — add the exact URL.
    links: [{ label: 'GitHub profile', href: 'https://github.com/Shreyas-cpu' }],
    outcome: 'Approvals, vendor lookups, inventory and POs — through approved tools only.',
  },
  {
    slug: 'aurum',
    index: '02',
    title: 'AURUM',
    kicker: 'Adaptive Unified Routing for Urgent Medicine',
    oneLiner: 'An emergency-intelligence OS that triages patients and routes ambulances in under half a second.',
    context: 'Presented at HackArena 2.0 (Mumbai Zonals). Research submitted to IEEE PuneCon 2026.',
    role: 'System design, triage model and routing engine.',
    problem:
      'In a mass-casualty event, dispatchers must decide which patient goes to which hospital, by which road, while hospitals fill up. Every minute of guesswork costs lives, and the receiving team often learns about the patient only at the door.',
    approach: [
      { name: 'APEX · triage', text: 'XGBoost on engineered vitals — Shock Index, pulse pressure, GCS, SpO₂ — with SHAP so every triage call is explainable.' },
      { name: 'ORACLE · forecast', text: 'Predicts hospital capacity so patients aren’t sent to a full emergency room.' },
      { name: 'NEXUS · routing', text: 'Integer Linear Programming (PuLP / OR-Tools) assigns many patients at once, with OSRM / Haversine rerouting while in transit.' },
      { name: 'HELIX · dispatch', text: 'Sends a pre-arrival patient brief so the hospital is ready before the ambulance arrives.' },
    ],
    flow: [
      { label: 'APEX', sub: 'triage', kind: 'ai' },
      { label: 'ORACLE', sub: 'capacity', kind: 'ai' },
      { label: 'NEXUS', sub: 'ILP routing', kind: 'guard' },
      { label: 'HELIX', sub: 'dispatch', kind: 'data' },
    ],
    metrics: [
      { value: '<500 ms', label: 'routing decision' },
      { value: '<2 s', label: 'redistributing 6–8 mass-casualty patients' },
      { value: '206', label: 'Pune-region hospitals mapped' },
      { value: '10,000', label: 'synthetic patient cases' },
      { value: '8–15 min', label: 'in-hospital prep saved by pre-arrival briefs' },
    ],
    stack: ['Python', 'XGBoost', 'SHAP', 'OR-Tools', 'PuLP', 'OSRM', 'FastAPI', 'WebSockets'],
    tags: ['Multi-agent', 'XGBoost', 'OR-Tools', 'OSRM'],
    links: [],
    outcome: 'Routes in <500 ms. Redistributes a mass-casualty event in <2 s.',
  },
  {
    slug: 'edgeguard-ai',
    index: '03',
    title: 'EdgeGuard-AI',
    kicker: 'CSE Honors with Research · 2027',
    oneLiner: 'Three agents on your phone’s NPU that stop zero-day threats — with zero cloud.',
    context: 'My CSE Honors with Research project. Research Review III presented to the faculty council.',
    role: 'Sole researcher and engineer.',
    problem:
      'Mobile security that depends on the cloud is slow, leaks data, and fails offline. Zero-day threats need to be caught and stopped on the device itself — without draining the battery.',
    approach: [
      { name: 'Telemetry Observer', text: 'An Android background service watching sockets, CPU and permissions.' },
      { name: 'Threat Analyst', text: 'A sub-60 KB INT8 TinyML model on the Hexagon NPU, with inference under 45 ms.' },
      { name: 'Policy Enforcer', text: 'A VpnService-based actuator that cuts sockets and quarantines processes.' },
    ],
    flow: [
      { label: 'Observer', sub: 'sockets · CPU · perms', kind: 'data' },
      { label: 'Analyst', sub: 'INT8 on Hexagon NPU', kind: 'ai' },
      { label: 'Enforcer', sub: 'cut · quarantine', kind: 'guard' },
    ],
    metrics: [
      { value: '<45 ms', label: 'on-NPU inference' },
      { value: '<60 KB', label: 'INT8 model' },
      { value: '<500 ms', label: 'target time to mitigation' },
      { value: '100%', label: 'on-device, <5% daily battery (target)' },
    ],
    stack: ['TensorFlow Lite (Hexagon)', 'PyTorch', 'Edge Impulse', 'Android NDK', 'eBPF', 'Kotlin', 'Jetpack Compose'],
    tags: ['Edge AI', 'TinyML', 'Android', 'Security'],
    links: [],
    outcome: '<45 ms inference on a <60 KB model. Fully on-device.',
  },
]

export type MoreProject = { title: string; text: string; tags: string[]; href?: string; meta?: string }

export const moreWork: MoreProject[] = [
  {
    title: 'SYNAPSE-SWARM',
    meta: 'Final-year project · 2026–27',
    // TODO(confirm): brief asks for 2–3 lines on architecture/results.
    text: 'A multi-agent system that improves itself over time. Sole author, guided by Dr. Ayyakkannu Selvaraj.',
    tags: ['Multi-agent', 'Self-improvement', 'LLMs'],
    href: 'https://github.com/Shreyas-cpu/Self-Improving-Multi-Agentic-System---SYNAPSE-SWARM',
  },
  {
    title: 'AstraAssist',
    meta: 'Smart India Hackathon · ISRO',
    text: 'A fully offline assistant that watches astronauts run experiments: CV observer, local Llama 3.2 harness, offline RAG for new SOPs, and voice alerts.',
    tags: ['Ollama', 'RAG', 'FastAPI', 'Piper TTS'],
  },
  {
    title: '4D-Humans-Realtime',
    meta: 'HMR 2.0',
    text: 'Orientation-agnostic 3D human mesh recovery that reconstructs astronaut postures in microgravity.',
    tags: ['PyTorch', 'OpenCV', 'ONNX'],
  },
  {
    title: 'VIGIL VMS',
    meta: 'Client delivery',
    text: 'WhatsApp-first, QR-powered visitor management for commercial buildings.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'NoteSphere',
    meta: 'with Abid Abdulla & Manish Patil',
    text: 'A full-stack AI notes app.',
    tags: ['Next.js 14', 'Firebase', 'Gemini Pro'],
  },
]

export const otherProjects = [
  'Project Aura — AQI forecasting across India',
  'AegisOps — autonomous cloud remediation',
  'CSOS v2.0 — smart-city safety OS',
  'cal_triage_env — clinical triage eval env',
  'Soil Sense — AI agriculture research',
  'OmniBrief AI',
  'NexCheck',
  'CodeAura — codebase intelligence agent',
  'SCRIPT — courier parcel OCR',
  'Quantum Variational Classifier — Qiskit',
  'Gemini multimodal lie detector',
  'Aadhaar Data Analytics Portal',
] as const

export const getCaseStudy = (slug: string | undefined) => caseStudies.find((c) => c.slug === slug)
