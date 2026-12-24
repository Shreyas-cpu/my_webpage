import type { CSSProperties, ReactNode } from 'react'
import type { PropKind } from '../../content/gallery'

/*
 * Illustrative "props": small animated mock screens showing what each project does.
 * They are drawings, not screenshots, and deliberately carry no result numbers.
 */

const A = 'var(--accent)'
const D = 'var(--data)'
const T = 'var(--text)'
const M = 'var(--muted)'
const L = 'var(--line)'
const S = 'var(--surface)'
const B = 'var(--bg)'

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

function Label({ x, y, children, c = M, s = 10, anchor }: { x: number; y: number; children: ReactNode; c?: string; s?: number; anchor?: 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={c} fontSize={s} textAnchor={anchor} style={{ fontFamily: 'var(--font-mono)' }}>
      {children}
    </text>
  )
}

function Box({ x, y, w, h, c = L, fill = S, r = 8 }: { x: number; y: number; w: number; h: number; c?: string; fill?: string; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={c} />
}

/** Dashed line whose dashes travel from start to end. */
function Flow({ d, c = A }: { d: string; c?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth="1.5" strokeDasharray="4 6" className="prop-flow" />
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <>
      <Box x={140} y={14} w={120} h={222} r={20} fill={B} />
      <rect x={180} y={21} width={40} height={6} rx={3} fill={L} />
      {children}
    </>
  )
}

const scenes: Record<PropKind, () => ReactNode> = {
  sap: () => (
    <>
      <Box x={20} y={28} w={190} h={32} />
      <Label x={32} y={48} c={T}>“approve the pending PO”</Label>
      <g className="prop-step" style={delay(0.6)}>
        <Box x={60} y={76} w={200} h={30} c={A} />
        <Label x={72} y={95} c={A}>▸ approve_workflow_item()</Label>
      </g>
      <g className="prop-step" style={delay(1.4)}>
        <Box x={20} y={122} w={170} h={30} />
        <Label x={32} y={141} c={D}>✓ approved tool · logged</Label>
      </g>
      <Flow d="M300 91 H360 V190" />
      <Flow d="M260 91 H300" />
      {['LLM', 'MCP', 'BTP', 'SAP'].map((n, i) => (
        <g key={n}>
          <Box x={20 + i * 96} y={190} w={72} h={34} c={n === 'MCP' ? A : L} />
          <Label x={56 + i * 96} y={211} c={n === 'MCP' ? A : T} anchor="middle">{n}</Label>
          {i < 3 && <Flow d={`M${92 + i * 96} 207 h24`} c={D} />}
        </g>
      ))}
    </>
  ),
  aurum: () => (
    <>
      {[50, 110, 170].map((y) => <path key={y} d={`M0 ${y} H400`} stroke={L} />)}
      {[70, 160, 250, 330].map((x) => <path key={x} d={`M${x} 0 V250`} stroke={L} />)}
      <Flow d="M70 170 H160 V110 H250 V50 H330" />
      <circle cx={70} cy={170} r={7} fill={A} className="prop-pulse" />
      {[[330, 50, true], [330, 170, false], [160, 50, false]].map(([x, y, on], i) => (
        <g key={i}>
          <Box x={(x as number) - 13} y={(y as number) - 13} w={26} h={26} c={on ? D : L} r={6} />
          <path d={`M${x} ${(y as number) - 7}v14M${(x as number) - 7} ${y}h14`} stroke={on ? D : M} strokeWidth="3" />
        </g>
      ))}
      <g className="prop-travel" style={{ offsetPath: "path('M70 170 H160 V110 H250 V50 H330')" }}>
        <rect x={-13} y={-8} width={26} height={16} rx={4} fill={T} />
        <path d="M0 -5v10M-5 0h10" stroke={A} strokeWidth="2.5" />
      </g>
      <Box x={16} y={196} w={182} h={40} fill={B} />
      <Label x={28} y={213} c={A}>APEX · priority: critical</Label>
      <Label x={28} y={227}>NEXUS · route assigned</Label>
    </>
  ),
  edge: () => (
    <Phone>
      {['Observer', 'Analyst · NPU', 'Enforcer'].map((n, i) => (
        <g key={n}>
          <Box x={154} y={40 + i * 46} w={92} h={30} c={i === 1 ? A : L} />
          <Label x={200} y={59 + i * 46} c={T} anchor="middle">{n}</Label>
          {i < 2 && <Flow d={`M200 ${70 + i * 46}v16`} />}
        </g>
      ))}
      <g className="prop-step" style={delay(1.2)}>
        <Box x={154} y={182} w={92} h={40} c={A} fill={B} />
        <Label x={200} y={199} c={A} anchor="middle">⛨ threat</Label>
        <Label x={200} y={213} c={T} anchor="middle">socket cut</Label>
      </g>
      <Flow d="M20 55 H140" c={D} />
      <Label x={20} y={45}>app traffic</Label>
      <Label x={290} y={130}>cloud: none</Label>
      <path d="M296 108a14 14 0 0 1 4-27 20 20 0 0 1 37 6 11 11 0 0 1-2 21z" fill="none" stroke={M} />
      <path d="M292 76l52 40" stroke={A} strokeWidth="2" />
    </Phone>
  ),
  swarm: () => {
    const agents = [['Architect', 130, 34], ['Generator', 240, 90], ['Critic', 200, 196], ['Sandbox', 60, 196], ['Reflector', 20, 90]] as const
    return (
      <>
        {agents.map(([n, x, y], i) => {
          const [, nx, ny] = agents[(i + 1) % agents.length]
          return <Flow key={n} d={`M${x + 40} ${y + 13} L${nx + 40} ${ny + 13}`} c={L} />
        })}
        {agents.map(([n, x, y], i) => (
          <g key={n}>
            <Box x={x} y={y} w={82} h={28} />
            <rect x={x} y={y} width={82} height={28} rx={8} fill="none" stroke={A} className="prop-turn" style={delay(i)} />
            <Label x={x + 41} y={y + 18} c={T} anchor="middle">{n}</Label>
          </g>
        ))}
        <Flow d="M102 104 C170 130 260 140 320 128" />
        <Box x={320} y={70} w={66} h={120} c={D} />
        <Label x={353} y={86} c={D} anchor="middle">VAULT</Label>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} className="prop-step" style={delay(i * 0.7)}>
            <Box x={328} y={98 + i * 22} w={50} h={16} r={4} fill={B} />
            <Label x={353} y={110 + i * 22} s={8} anchor="middle">rule {i + 1}</Label>
          </g>
        ))}
      </>
    )
  },
  astra: () => (
    <>
      <Box x={16} y={18} w={240} h={214} fill={B} />
      <Label x={28} y={36} c={A}>● CAM 01 · offline</Label>
      <Skeleton x={136} y={60} />
      <rect x={70} y={48} width={132} height={164} fill="none" stroke={D} strokeDasharray="10 8" />
      <path d="M16 40H256" stroke={A} opacity={0.5} className="prop-scan" />
      <Label x={272} y={40}>procedure</Label>
      {['open rack', 'load sample', 'seal lid', 'log result'].map((s, i) => (
        <g key={s}>
          <Label x={272} y={66 + i * 24} c={i < 2 ? D : i === 2 ? A : M}>{i < 2 ? '✓' : i === 2 ? '▸' : '○'} {s}</Label>
        </g>
      ))}
      <g className="prop-step" style={delay(1)}>
        <Box x={266} y={176} w={118} h={46} c={A} />
        <Label x={276} y={195} c={A}>♪ voice alert</Label>
        <Label x={276} y={210} c={T}>“seal the lid”</Label>
      </g>
    </>
  ),
  pose: () => (
    <>
      <Box x={16} y={18} w={178} h={214} fill={B} />
      <Box x={206} y={18} w={178} h={214} fill={B} />
      <Label x={28} y={36}>camera</Label>
      <Label x={218} y={36} c={A}>3D mesh</Label>
      <Skeleton x={105} y={60} />
      <g className="prop-sway">
        {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={295} cy={92 + i * 20} rx={i < 1 ? 16 : 30 - Math.abs(i - 2) * 4} ry={7} fill="none" stroke={A} opacity={0.75} />)}
        <path d="M295 78V200M278 90L268 200M312 90L322 200" stroke={A} opacity={0.4} />
        <circle cx={295} cy={66} r={14} fill="none" stroke={A} />
      </g>
    </>
  ),
  vms: () => (
    <Phone>
      <Label x={200} y={48} c={T} anchor="middle">Visitor pass</Label>
      {Array.from({ length: 49 }, (_, i) => ((i * 7 + (i % 5) * 3) % 4 < 2 ? <rect key={i} x={169 + (i % 7) * 9} y={60 + Math.floor(i / 7) * 9} width={8} height={8} fill={T} /> : null))}
      <path d="M160 62H240" stroke={A} strokeWidth="2" className="prop-qr" />
      <g className="prop-step" style={delay(0.8)}>
        <Box x={150} y={142} w={100} h={34} />
        <Label x={158} y={156} c={D}>WhatsApp</Label>
        <Label x={158} y={169} c={T} s={9}>Your guest is here</Label>
      </g>
      <g className="prop-step" style={delay(1.8)}>
        <Box x={150} y={186} w={100} h={28} c={A} fill={A} />
        <Label x={200} y={204} c="var(--on-accent)" anchor="middle">Approve entry</Label>
      </g>
    </Phone>
  ),
  notes: () => (
    <>
      <Box x={16} y={18} w={100} h={214} />
      {['Inbox', 'Lectures', 'Ideas', 'Projects'].map((n, i) => <Label key={n} x={30} y={46 + i * 26} c={i === 1 ? A : M}>{n}</Label>)}
      <Box x={128} y={18} w={256} h={214} fill={B} />
      <Label x={144} y={44} c={T} s={13}>Lecture notes</Label>
      {[200, 224, 170, 212].map((w, i) => <rect key={i} x={144} y={60 + i * 18} width={w} height={6} rx={3} fill={L} />)}
      <g className="prop-step" style={delay(1)}>
        <Box x={144} y={140} w={224} h={78} c={A} />
        <Label x={156} y={160} c={A}>✦ Gemini summary</Label>
        {[190, 160, 176].map((w, i) => <rect key={i} x={156} y={172 + i * 13} width={w} height={5} rx={2.5} fill={M} className="prop-type" style={delay(1 + i * 0.4)} />)}
      </g>
    </>
  ),
  skill: () => (
    <>
      <Box x={20} y={20} w={360} h={34} c={A} />
      <Label x={34} y={42} c={T}>⌕ find me a skill for LaTeX resumes</Label>
      {['skills.sh', 'ClawHub', 'SkillsMP', 'GitHub'].map((n, i) => (
        <g key={n}>
          <Flow d={`M${62 + i * 92} 54v20`} c={D} />
          <Box x={26 + i * 92} y={74} w={74} h={24} />
          <Label x={63 + i * 92} y={90} anchor="middle">{n}</Label>
        </g>
      ))}
      {[230, 170, 110].map((w, i) => (
        <g key={i} className="prop-step" style={delay(0.5 + i * 0.5)}>
          <Box x={20} y={112 + i * 40} w={360} h={32} c={i === 0 ? A : L} />
          <Label x={34} y={132 + i * 40} c={i === 0 ? A : T}>#{i + 1}</Label>
          <rect x={62} y={125 + i * 40} width={w} height={6} rx={3} fill={i === 0 ? A : L} />
          <Label x={366} y={132 + i * 40} anchor="end">{i === 0 ? 'install ⏎' : '★'}</Label>
        </g>
      ))}
    </>
  ),
  mssql: () => (
    <Terminal title="mcp · sql server">
      <Label x={32} y={66} c={T}>› SELECT TOP 5 * FROM orders</Label>
      <g className="prop-step" style={delay(0.5)}>
        <Label x={32} y={86} c={D}>✓ rows returned · audited</Label>
      </g>
      <g className="prop-step" style={delay(1.4)}>
        <Label x={32} y={116} c={T}>› DROP TABLE orders</Label>
        <Label x={32} y={136} c={A}>✕ SAFETY_LOCK · read-only mode</Label>
      </g>
      <Label x={32} y={168}>live telemetry</Label>
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={32 + i * 15.5} y={180} width={9} height={36} rx={2} fill={i % 7 === 5 ? A : D} className="prop-bar" style={delay(i * 0.09)} />)}
    </Terminal>
  ),
  arch: () => (
    <Terminal title="orchestrator">
      <Label x={32} y={66} c={T}>$ update my system</Label>
      <g className="prop-step" style={delay(0.4)}>
        <Box x={32} y={80} w={336} h={28} c={A} fill={B} />
        <Label x={200} y={98} c={A} anchor="middle">⛨ guardrail · needs your approval</Label>
      </g>
      {['System', 'Code', 'DevOps', 'Research'].map((n, i) => (
        <g key={n}>
          <Flow d={`M200 108 C200 140 ${70 + i * 86} 128 ${70 + i * 86} 160`} c={D} />
          <Box x={34 + i * 86} y={160} w={72} h={44} />
          <Label x={70 + i * 86} y={186} c={T} anchor="middle">{n}</Label>
        </g>
      ))}
    </Terminal>
  ),
  qnn: () => (
    <>
      {[0, 1, 2, 3].map((q) => (
        <g key={q}>
          <Label x={14} y={54 + q * 48} c={T}>q{q}</Label>
          <path d={`M36 ${50 + q * 48}H386`} stroke={L} />
          <Flow d={`M36 ${50 + q * 48}H386`} c={D} />
          {['H', 'RY', 'RZ'].map((g, i) => (
            <g key={g}>
              <Box x={54 + i * 62} y={36 + q * 48} w={34} h={28} r={5} c={i ? A : D} />
              <Label x={71 + i * 62} y={54 + q * 48} c={T} anchor="middle">{g}</Label>
            </g>
          ))}
          <Box x={336} y={36 + q * 48} w={34} h={28} r={5} />
          <path d={`M343 ${56 + q * 48}a10 10 0 0 1 20 0M353 ${56 + q * 48}l7 -11`} stroke={A} fill="none" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="prop-step" style={delay(i * 0.6)}>
          <path d={`M${245 + i * 26} ${50 + i * 48}v48`} stroke={A} />
          <circle cx={245 + i * 26} cy={50 + i * 48} r={4} fill={A} />
          <circle cx={245 + i * 26} cy={98 + i * 48} r={8} fill="none" stroke={A} />
        </g>
      ))}
    </>
  ),
  plateau: () => (
    <>
      <path d="M40 20V210H384" stroke={M} fill="none" />
      <Label x={46} y={28}>gradient variance</Label>
      <Label x={384} y={230} anchor="end">qubits →</Label>
      <path d="M48 44C110 60 130 150 200 182S320 204 380 205" fill="none" stroke={A} strokeWidth="2.5" pathLength={1} className="prop-draw" />
      <path d="M48 84C130 100 190 116 380 128" fill="none" stroke={D} strokeWidth="2" pathLength={1} className="prop-draw" />
      <Label x={300} y={118} c={D}>classical</Label>
      <Label x={270} y={195} c={A}>barren plateau</Label>
    </>
  ),
  code: () => {
    const n = [[200, 56], [110, 118], [200, 130], [292, 112], [70, 196], [152, 200], [258, 190], [336, 188]]
    const e = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7]]
    return (
      <>
        <Box x={20} y={14} w={360} h={26} />
        <Label x={32} y={31}>github.com/owner/repo</Label>
        {e.map(([a, b], i) => <Flow key={i} d={`M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}`} c={a ? L : A} />)}
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i ? 11 : 17} fill={i ? S : A} stroke={i % 3 ? D : A} className="prop-pop" style={delay(i * 0.18)} />
        ))}
        <Label x={200} y={87} c={T} anchor="middle">entry point</Label>
        <Label x={200} y={236} anchor="middle">dependency graph</Label>
      </>
    )
  },
  calendar: () => (
    <>
      {['09', '11', '13', '15'].map((h, i) => (
        <g key={h}>
          <Label x={16} y={48 + i * 52}>{h}:00</Label>
          <path d={`M54 ${44 + i * 52}H384`} stroke={L} />
        </g>
      ))}
      <Box x={70} y={50} w={140} h={60} c={D} />
      <Label x={80} y={68} c={T}>Design review</Label>
      <g className="prop-resolve">
        <Box x={130} y={80} w={140} h={60} c={A} />
        <Label x={140} y={126} c={T}>1:1 sync</Label>
      </g>
      <Box x={70} y={158} w={140} h={44} />
      <Label x={80} y={184}>locked · lunch</Label>
      <Label x={384} y={236} c={A} anchor="end">action: reschedule</Label>
    </>
  ),
  travel: () => (
    <>
      <Box x={20} y={18} w={220} h={30} />
      <Label x={32} y={37} c={T}>Pune → Goa, this Friday</Label>
      {['flight', 'stay', 'transfer'].map((n, i) => (
        <g key={n} className="prop-step" style={delay(0.5 + i * 0.6)}>
          <Box x={20 + i * 124} y={70} w={112} h={96} c={i === 0 ? A : L} />
          <Label x={32 + i * 124} y={90} c={i === 0 ? A : D}>{n}</Label>
          {[78, 56].map((w, j) => <rect key={j} x={32 + i * 124} y={104 + j * 14} width={w} height={6} rx={3} fill={L} />)}
          <Box x={32 + i * 124} y={136} w={88} h={20} r={5} fill={B} />
          <Label x={76 + i * 124} y={150} c={T} anchor="middle">select</Label>
        </g>
      ))}
      <Flow d="M40 214 Q200 150 360 214" />
      <g className="prop-travel" style={{ offsetPath: "path('M40 214 Q200 150 360 214')" }}>
        <path d="M11 0L-8 -7L-3 0L-8 7Z" fill={T} />
      </g>
    </>
  ),
  aqi: () => (
    <>
      <path d="M36 20V214H384" stroke={M} fill="none" />
      <Label x={44} y={30}>AQI</Label>
      <rect x={252} y={20} width={132} height={194} fill={A} opacity={0.08} />
      <Label x={262} y={36} c={A}>forecast</Label>
      <path d="M40 160L66 138L90 150L116 100L142 118L170 86L196 128L224 110L252 122" fill="none" stroke={D} strokeWidth="2.5" pathLength={1} className="prop-draw" />
      <path d="M252 122L280 96L308 108L338 70L376 92" fill="none" stroke={A} strokeWidth="2.5" strokeDasharray="6 5" className="prop-flow" />
      <circle cx={252} cy={122} r={5} fill={T} className="prop-pulse" />
      <Label x={384} y={232} anchor="end">time →</Label>
    </>
  ),
}

function Skeleton({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="prop-sway">
      <path d="M0 22V80M0 32L-30 58L-42 40M0 32L30 54L46 76M0 80L-22 112L-20 142M0 80L24 110L36 138" fill="none" stroke={D} strokeWidth="2.5" />
      {[[0, 8], [0, 32], [-30, 58], [-42, 40], [30, 54], [46, 76], [0, 80], [-22, 112], [-20, 142], [24, 110], [36, 138]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i ? 4 : 12} fill={i ? A : 'none'} stroke={A} />
      ))}
    </g>
  )
}

function Terminal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Box x={16} y={16} w={368} h={218} r={12} fill={S} />
      {[0, 1, 2].map((i) => <circle key={i} cx={32 + i * 13} cy={32} r={4} fill={i ? L : A} />)}
      <Label x={368} y={36} anchor="end">{title}</Label>
      <path d="M16 46H384" stroke={L} />
      {children}
    </>
  )
}

export function ProjectProp({ kind, title, className = '' }: { kind: PropKind; title: string; className?: string }) {
  return (
    <figure className={`grid-lines overflow-hidden rounded-2xl border border-line bg-bg ${className}`}>
      <svg viewBox="0 0 400 250" className="block h-auto w-full" role="img" aria-label={`Illustration of ${title}`}>
        {scenes[kind]()}
      </svg>
    </figure>
  )
}
