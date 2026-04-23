"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const W = 440;
const H = 280;

const CL = { cx: 155, cy: 140, r: 112 };
const CR = { cx: 285, cy: 140, r: 112 };

const LEFT_NODES = [
  { id: "l1", x: 76, y: 72 },
  { id: "l2", x: 46, y: 148 },
  { id: "l3", x: 88, y: 224 },
];
const RIGHT_NODES = [
  { id: "r1", x: 364, y: 72 },
  { id: "r2", x: 394, y: 148 },
  { id: "r3", x: 352, y: 224 },
];
const CENTER = { x: 220, y: 132 };

const HL = LEFT_NODES[0];
const HR = RIGHT_NODES[0];

const SPRING = { type: "spring" as const, stiffness: 340, damping: 28 };

interface Props {
  theme?: "dark" | "light";
  loop?: boolean;
}

export default function CircleGraph({ theme = "dark", loop = false }: Props) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!loop) return;
    const t = setTimeout(() => setCycle((c) => c + 1), 6800);
    return () => clearTimeout(t);
  }, [cycle, loop]);

  const isDark = theme === "dark";

  const circleStroke = isDark ? "rgba(167,139,250,0.22)" : "rgba(78,29,149,0.18)";
  const circleStrokeFill = isDark ? "rgba(167,139,250,0.04)" : "rgba(78,29,149,0.04)";
  const nodeColor = isDark ? "var(--connection-node)" : "#7c3aed";
  const centerColor = isDark ? "var(--connection-node-hl)" : "#4c1d95";
  const lineColor = isDark ? "var(--connection-line)" : "#22ffaa";
  const edgeColor = isDark ? "rgba(167,139,250,0.12)" : "rgba(78,29,149,0.10)";

  const nd = (i: number) => 0.5 + i * 0.13;

  return (
    <svg
      key={cycle}
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="100%"
      style={{ width: "100%", overflow: "visible" }}
      aria-hidden="true"
    >
      {/* Circle fills */}
      {[CL, CR].map((c, i) => (
        <motion.circle
          key={`fill-${i}`}
          cx={c.cx}
          cy={c.cy}
          r={c.r}
          fill={circleStrokeFill}
          stroke="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: i * 0.12 }}
        />
      ))}

      {/* Circle outlines */}
      {[CL, CR].map((c, i) => (
        <motion.circle
          key={`stroke-${i}`}
          cx={c.cx}
          cy={c.cy}
          r={c.r}
          fill="none"
          stroke={circleStroke}
          strokeWidth={1.5}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.3, delay: i * 0.1, ease: "easeOut" }}
        />
      ))}

      {/* Faint edges to center */}
      {[...LEFT_NODES.slice(1), ...RIGHT_NODES.slice(1)].map((n, i) => (
        <motion.line
          key={`e${i}`}
          x1={n.x}
          y1={n.y}
          x2={CENTER.x}
          y2={CENTER.y}
          stroke={edgeColor}
          strokeWidth={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.6 + i * 0.08 }}
        />
      ))}

      {/* Left nodes */}
      {LEFT_NODES.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={5}
          fill={nodeColor}
          opacity={0.6}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ ...SPRING, delay: nd(i) }}
        />
      ))}

      {/* Right nodes */}
      {RIGHT_NODES.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={5}
          fill={nodeColor}
          opacity={0.6}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ ...SPRING, delay: nd(i + 3) }}
        />
      ))}

      {/* Center node */}
      <motion.circle
        cx={CENTER.x}
        cy={CENTER.y}
        r={9}
        fill={centerColor}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...SPRING, delay: 2.0 }}
      />

      {/* Highlight connection: HL → center → HR */}
      <motion.path
        d={`M ${HL.x} ${HL.y} L ${CENTER.x} ${CENTER.y} L ${HR.x} ${HR.y}`}
        fill="none"
        stroke={lineColor}
        strokeWidth={2.5}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.7, ease: [0, 0, 0.2, 1] }}
      />

      {/* Highlight endpoints */}
      <motion.circle
        cx={HL.x}
        cy={HL.y}
        r={7}
        fill={lineColor}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 2.6 }}
      />
      <motion.circle
        cx={HR.x}
        cy={HR.y}
        r={7}
        fill={lineColor}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 4.1 }}
      />
    </svg>
  );
}
