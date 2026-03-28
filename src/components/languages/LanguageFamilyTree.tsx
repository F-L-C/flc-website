'use client'

import { useRouter } from 'next/navigation'
import { motion, useInView } from 'framer-motion'
import { useRef, useCallback } from 'react'

// ── Node data ──────────────────────────────────────────────────────────────
type NodeShape = { cx: number; cy: number } & (
  | { shape: 'circle'; r: number }
  | { shape: 'ellipse'; rx: number; ry: number }
)

type NodeKind = 'root' | 'family' | 'context-family' | 'branch' | 'context-branch' | 'flc' | 'context'

type TreeNodeDef = NodeShape & {
  id: string
  kind: NodeKind
  label: string
  line2?: string
  emoji?: string
  symbol?: string
  slug?: string
}

const NODES: TreeNodeDef[] = [
  { id: 'root',         kind: 'root',           label: 'World',        line2: 'Languages', cx: 440, cy: 24,  shape: 'circle',  r: 26 },

  { id: 'ie',           kind: 'family',         label: 'Indo-European',                    cx: 240, cy: 108, shape: 'ellipse', rx: 50, ry: 18 },
  { id: 'japonic',      kind: 'family',         label: 'Japonic',                          cx: 610, cy: 108, shape: 'ellipse', rx: 34, ry: 16 },
  { id: 'koreanic',     kind: 'context-family', label: 'Koreanic',                         cx: 760, cy: 108, shape: 'ellipse', rx: 34, ry: 16 },
  { id: 'austronesian', kind: 'context-family', label: 'Austronesian',                     cx: 920, cy: 108, shape: 'ellipse', rx: 42, ry: 16 },

  { id: 'romance',  kind: 'branch',         label: 'Romance',  cx: 100, cy: 186, shape: 'ellipse', rx: 30, ry: 14 },
  { id: 'germanic', kind: 'branch',         label: 'Germanic', cx: 260, cy: 186, shape: 'ellipse', rx: 32, ry: 14 },
  { id: 'slavic',   kind: 'context-branch', label: 'Slavic',   cx: 400, cy: 186, shape: 'ellipse', rx: 28, ry: 14 },

  { id: 'spanish',    kind: 'flc',     label: 'Spanish',    emoji: '🇪🇸', slug: 'spanish',    cx: 30,  cy: 264, shape: 'circle', r: 20 },
  { id: 'french',     kind: 'flc',     label: 'French',     emoji: '🇫🇷', slug: 'french',     cx: 78,  cy: 264, shape: 'circle', r: 20 },
  { id: 'italian',    kind: 'flc',     label: 'Italian',    emoji: '🇮🇹', slug: 'italian',    cx: 126, cy: 264, shape: 'circle', r: 20 },
  { id: 'german',     kind: 'flc',     label: 'German',     emoji: '🇩🇪', slug: 'german',     cx: 258, cy: 264, shape: 'circle', r: 20 },
  { id: 'japanese',   kind: 'flc',     label: 'Japanese',   emoji: '🇯🇵', slug: 'japanese',   cx: 594, cy: 264, shape: 'circle', r: 20 },

  { id: 'portuguese', kind: 'context', label: 'Portuguese', emoji: '🇵🇹', cx: 172, cy: 264, shape: 'circle', r: 16 },
  { id: 'romanian',   kind: 'context', label: 'Romanian',   emoji: '🇷🇴', cx: 218, cy: 264, shape: 'circle', r: 16 },
  { id: 'dutch',      kind: 'context', label: 'Dutch',      emoji: '🇳🇱', cx: 306, cy: 264, shape: 'circle', r: 16 },
  { id: 'english',    kind: 'context', label: 'English',    emoji: '🇬🇧', cx: 350, cy: 264, shape: 'circle', r: 16 },
  { id: 'swedish',    kind: 'context', label: 'Swedish',    emoji: '🇸🇪', cx: 394, cy: 264, shape: 'circle', r: 16 },
  { id: 'russian',    kind: 'context', label: 'Russian',    emoji: '🇷🇺', cx: 438, cy: 264, shape: 'circle', r: 16 },
  { id: 'polish',     kind: 'context', label: 'Polish',     emoji: '🇵🇱', cx: 482, cy: 264, shape: 'circle', r: 16 },
  { id: 'czech',      kind: 'context', label: 'Czech',      emoji: '🇨🇿', cx: 526, cy: 264, shape: 'circle', r: 16 },
  { id: 'ryukyuan',   kind: 'context', label: 'Ryukyuan',   symbol: '琉球', cx: 638, cy: 264, shape: 'circle', r: 16 },
  { id: 'korean',     kind: 'context', label: 'Korean',     emoji: '🇰🇷', cx: 760, cy: 264, shape: 'circle', r: 16 },
  { id: 'malay',      kind: 'context', label: 'Malay',      emoji: '🇲🇾', cx: 858, cy: 264, shape: 'circle', r: 16 },
  { id: 'indonesian', kind: 'context', label: 'Indonesian', emoji: '🇮🇩', cx: 912, cy: 264, shape: 'circle', r: 16 },
  { id: 'filipino',   kind: 'context', label: 'Filipino',   emoji: '🇵🇭', cx: 964, cy: 264, shape: 'circle', r: 16 },
]

const EDGES: { from: string; to: string; dashed: boolean }[] = [
  { from: 'root', to: 'ie',           dashed: false },
  { from: 'root', to: 'japonic',      dashed: false },
  { from: 'root', to: 'koreanic',     dashed: true  },
  { from: 'root', to: 'austronesian', dashed: true  },

  { from: 'ie', to: 'romance',  dashed: false },
  { from: 'ie', to: 'germanic', dashed: false },
  { from: 'ie', to: 'slavic',   dashed: true  },

  { from: 'romance', to: 'spanish',    dashed: false },
  { from: 'romance', to: 'french',     dashed: false },
  { from: 'romance', to: 'italian',    dashed: false },
  { from: 'romance', to: 'portuguese', dashed: true  },
  { from: 'romance', to: 'romanian',   dashed: true  },

  { from: 'germanic', to: 'german',  dashed: false },
  { from: 'germanic', to: 'dutch',   dashed: true  },
  { from: 'germanic', to: 'english', dashed: true  },
  { from: 'germanic', to: 'swedish', dashed: true  },

  { from: 'slavic', to: 'russian', dashed: true },
  { from: 'slavic', to: 'polish',  dashed: true },
  { from: 'slavic', to: 'czech',   dashed: true },

  { from: 'japonic', to: 'japanese',  dashed: false },
  { from: 'japonic', to: 'ryukyuan',  dashed: true  },

  { from: 'koreanic',     to: 'korean',     dashed: true },
  { from: 'austronesian', to: 'malay',      dashed: true },
  { from: 'austronesian', to: 'indonesian', dashed: true },
  { from: 'austronesian', to: 'filipino',   dashed: true },
]

// ── Helpers ─────────────────────────────────────────────────────────────────
const nodeById = new Map(NODES.map(n => [n.id, n]))

function nodeRadius(n: TreeNodeDef): number {
  return n.shape === 'circle' ? n.r : n.ry
}

function edgePath(fromId: string, toId: string): string {
  const a = nodeById.get(fromId)!
  const b = nodeById.get(toId)!
  const x1 = a.cx, y1 = a.cy + nodeRadius(a)
  const x2 = b.cx, y2 = b.cy - nodeRadius(b)
  const mid = (y1 + y2) / 2
  return `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`
}

// ── Framer Motion variants ───────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: 'easeOut' as const } },
}

const contextVariants = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: { opacity: 0.45, scale: 1, transition: { duration: 0.35, ease: 'easeOut' as const } },
}

// ── Node renderer ────────────────────────────────────────────────────────────
function TreeNodeEl({
  node,
  onNavigate,
}: {
  node: TreeNodeDef
  onNavigate: (slug: string) => void
}) {
  const isFlc     = node.kind === 'flc'
  const isContext = node.kind === 'context' || node.kind === 'context-family' || node.kind === 'context-branch'
  const isBranch  = node.kind === 'branch'  || node.kind === 'context-branch'
  const isFamily  = node.kind === 'family'  || node.kind === 'context-family'
  const isRoot    = node.kind === 'root'

  const shapeEl = node.shape === 'circle'
    ? <circle cx={node.cx} cy={node.cy} r={node.r}
        fill={isFlc || isRoot ? '#145a62' : '#0f2a30'}
        stroke={isContext ? '#445' : '#1d7a87'}
        strokeWidth={isFlc || isRoot ? 2 : 1.5}
        strokeDasharray={isContext ? '3 2' : undefined}
      />
    : <ellipse cx={node.cx} cy={node.cy} rx={node.rx} ry={node.ry}
        fill='#0f2a30'
        stroke={isContext ? '#445' : '#1d7a87'}
        strokeWidth={isContext ? 1.2 : 1.5}
        strokeDasharray={isContext ? '4 3' : undefined}
      />

  let content: React.ReactNode
  if (isRoot) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy - 4} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={0.9}>{node.label}</text>
        {node.line2 && <text x={node.cx} y={node.cy + 7} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={0.9}>{node.line2}</text>}
      </>
    )
  } else if (isFamily) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy + 4} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={isContext ? 0.5 : 0.85}>{node.label}</text>
        {node.id === 'japonic' && <text x={node.cx} y={node.cy + 14} textAnchor="middle" fontSize={7} fill="#f0f7f8" opacity={0.3} fontStyle="italic">isolate</text>}
      </>
    )
  } else if (isBranch) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy + 4} textAnchor="middle" fontSize={8} fill={isContext ? '#f0f7f8' : '#1d7a87'} opacity={isContext ? 0.4 : 1}>{node.label}</text>
      </>
    )
  } else {
    const r = nodeRadius(node)
    const emojiSize = r > 18 ? 14 : 12
    content = (
      <>
        {shapeEl}
        {node.emoji  && <text x={node.cx} y={node.cy - 2} textAnchor="middle" fontSize={emojiSize} opacity={isContext ? 0.5 : 1}>{node.emoji}</text>}
        {node.symbol && <text x={node.cx} y={node.cy - 2} textAnchor="middle" fontSize={10} fill="#f0f7f8" opacity={0.4}>{node.symbol}</text>}
        <text x={node.cx} y={node.cy + r - 3} textAnchor="middle" fontSize={6.5} fill="#f0f7f8" opacity={isContext ? 0.4 : 0.9}>{node.label}</text>
      </>
    )
  }

  if (isFlc && node.slug) {
    return (
      <motion.g
        variants={itemVariants}
        style={{ cursor: 'pointer' }}
        whileHover={{ filter: 'drop-shadow(0 0 8px #1d7a87)' }}
        onClick={() => onNavigate(node.slug!)}
        onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && onNavigate(node.slug!)}
        tabIndex={0}
        role="link"
        aria-label={`Explore ${node.label}`}
      >
        {content}
      </motion.g>
    )
  }

  return (
    <motion.g variants={isContext ? contextVariants : itemVariants}>
      {content}
    </motion.g>
  )
}

// ── Component ────────────────────────────────────────────────────────────────
export default function LanguageFamilyTree() {
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  const handleNavigate = useCallback(
    (slug: string) => router.push(`/languages/${slug}`),
    [router]
  )
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ background: '#0f1f21' }} className="py-16 px-4">
      <div className="text-center mb-8">
        <p className="font-body text-xs uppercase tracking-widest text-white/40 mb-1">Language Origins</p>
        <h2 className="font-heading text-3xl font-semibold" style={{ color: '#f0f7f8' }}>
          Family Tree
        </h2>
      </div>

      <div ref={ref} className="overflow-x-auto">
        <svg
          width={1020}
          height={360}
          viewBox="0 0 1020 360"
          style={{ display: 'block', margin: '0 auto', minWidth: 1020 }}
          fontFamily="Georgia, serif"
        >
          <motion.g
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={containerVariants}
          >
            {EDGES.map(edge => (
              <motion.path
                key={`${edge.from}-${edge.to}`}
                d={edgePath(edge.from, edge.to)}
                stroke={edge.dashed ? '#555' : '#1d7a87'}
                strokeWidth={edge.dashed ? 1 : 1.5}
                strokeDasharray={edge.dashed ? '4 3' : undefined}
                fill="none"
                opacity={edge.dashed ? 0.35 : 0.5}
                variants={itemVariants}
              />
            ))}

            {NODES.map(node => (
              <TreeNodeEl
                key={node.id}
                node={node}
                onNavigate={handleNavigate}
              />
            ))}

            <motion.g variants={itemVariants}>
              <circle cx={300} cy={330} r={7} fill="#145a62" stroke="#1d7a87" strokeWidth={1.5}/>
              <text x={313} y={334} fontSize={8} fill="#f0f7f8" opacity={0.65}>FLC taught — click to explore</text>
              <circle cx={530} cy={330} r={7} fill="#0f2a30" stroke="#445" strokeWidth={1.2} strokeDasharray="3 2"/>
              <text x={543} y={334} fontSize={8} fill="#f0f7f8" opacity={0.4}>Related language — context only</text>
            </motion.g>
          </motion.g>
        </svg>
      </div>
    </section>
  )
}
