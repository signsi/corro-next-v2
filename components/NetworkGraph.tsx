import { motion } from "framer-motion";

interface Props {
  phase: "forming" | "highlight" | "calm";
}

const W = 380;
const H = 320;

const NODES = [
  { id: 0, x: 75, y: 95 },
  { id: 1, x: 185, y: 55 },
  { id: 2, x: 295, y: 90 },
  { id: 3, x: 52, y: 200 },
  { id: 4, x: 192, y: 185 },
  { id: 5, x: 305, y: 215 },
  { id: 6, x: 148, y: 295 },
];

const N1_HIGHLIGHT = { x: 188, y: 70 };
const N4_HIGHLIGHT = { x: 191, y: 170 };

const EDGES = [
  [0, 1],
  [0, 3],
  [1, 2],
  [2, 5],
  [3, 4],
  [3, 6],
  [4, 5],
  [4, 6],
] as const;
const HIGHLIGHT_EDGE = [1, 4] as const;

const LABELS = ["kennt sich seit Jahren", "arbeitet ähnlich", "würde gut passen"];

const edgeKey = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`;

export default function NetworkGraph({ phase }: Props) {
  const isHighlight = phase === "highlight";
  const isCalm = phase === "calm";
  const showLabels = isHighlight || isCalm;

  const nodePositions = NODES.map((node) => {
    if (node.id === 1 && isHighlight) return { ...node, ...N1_HIGHLIGHT };
    if (node.id === 4 && isHighlight) return { ...node, ...N4_HIGHLIGHT };
    return node;
  });

  const getNode = (id: number) => nodePositions.find((node) => node.id === id)!;

  const midpoint = () => {
    const a = getNode(HIGHLIGHT_EDGE[0]);
    const b = getNode(HIGHLIGHT_EDGE[1]);
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ maxWidth: W, maxHeight: H }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {EDGES.map(([a, b]) => {
        const start = getNode(a);
        const end = getNode(b);

        return (
          <motion.line
            key={edgeKey(a, b)}
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke="var(--connection-node)"
            strokeOpacity={0.3}
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: (a + b) * 0.06, ease: [0, 0, 0.2, 1] }}
          />
        );
      })}

      {(() => {
        const start = getNode(HIGHLIGHT_EDGE[0]);
        const end = getNode(HIGHLIGHT_EDGE[1]);

        return (
          <motion.line
            key="highlight"
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={isHighlight || isCalm ? "var(--connection-line)" : "var(--connection-node)"}
            strokeOpacity={isHighlight || isCalm ? 1 : 0.3}
            strokeWidth={isHighlight || isCalm ? 2 : 1}
            filter={isHighlight || isCalm ? "url(#glow)" : undefined}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1, strokeWidth: isHighlight || isCalm ? 2 : 1 }}
            transition={{ duration: isHighlight ? 0.6 : 0.8, delay: 0.2, ease: [0, 0, 0.2, 1] }}
          />
        );
      })()}

      {nodePositions.map((node, index) => {
        const isHighlightedNode = node.id === 1 || node.id === 4;

        return (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={isHighlightedNode && (isHighlight || isCalm) ? 8 : 5}
            fill={isHighlightedNode && (isHighlight || isCalm) ? "var(--connection-node-hl)" : "var(--connection-node)"}
            filter={isHighlightedNode && isHighlight ? "url(#glow)" : undefined}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, cx: node.x, cy: node.y }}
            transition={{ duration: 0.4, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
          />
        );
      })}

      {showLabels && (
        <g>
          {LABELS.map((label, index) => {
            const mid = midpoint();

            return (
              <motion.text
                key={label}
                x={mid.x + 16}
                y={mid.y - 20 + index * 18}
                fontSize="10"
                fill="var(--violet-900)"
                initial={{ opacity: 0, x: mid.x + 8 }}
                animate={{ opacity: 1, x: mid.x + 16 }}
                transition={{ duration: 0.5, delay: index * 0.3, ease: [0, 0, 0.2, 1] }}
              >
                {label}
              </motion.text>
            );
          })}
        </g>
      )}
    </svg>
  );
}