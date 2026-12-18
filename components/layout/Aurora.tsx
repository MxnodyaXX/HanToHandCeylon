"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/*
  Soft, slowly flowing colour ribbons fixed behind the WHOLE site.
  Kept deliberately subtle (muted warm tones, heavy blur, slow motion)
  so it adds depth without distracting from the content.
  - Ribbons morph between path shapes (same structure → smooth interpolation)
  - As you scroll the layer slowly turns and shifts, so each section
    sees a slightly different part of it.
*/

const ribbonTop = [
  "M 420 330 C 640 180, 880 80, 1100 140 S 1340 110, 1560 -20",
  "M 400 280 C 660 240, 900 40, 1120 110 S 1360 160, 1560 20",
  "M 440 370 C 620 140, 860 120, 1080 170 S 1320 70, 1560 -60",
];
const ribbonBottom = [
  "M -120 720 C 100 620, 300 800, 540 740 S 860 640, 1060 820",
  "M -120 670 C 140 700, 320 720, 560 780 S 840 700, 1080 860",
  "M -120 760 C 80 580, 280 840, 520 700 S 880 600, 1040 780",
];

export function Aurora() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  // a little stronger on the landing view, then settles to a quiet level
  const opacity = useTransform(scrollYProgress, [0, 0.12], [1, 0.7]);

  const flow = (frames: string[], duration: number, delay = 0) => ({
    d: frames[0],
    fill: "none",
    strokeLinecap: "round" as const,
    ...(reduce
      ? {}
      : {
          animate: { d: [...frames, frames[0]] },
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
        }),
  });

  return (
    <motion.div className="aurora" aria-hidden="true" style={{ rotate, x, opacity }}>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="au-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE2B8" />
            <stop offset="55%" stopColor="#FFC183" />
            <stop offset="100%" stopColor="#FFAE8C" />
          </linearGradient>
          <linearGradient id="au-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFB59A" />
            <stop offset="50%" stopColor="#FFCB8E" />
            <stop offset="100%" stopColor="#FFE6C4" />
          </linearGradient>
          <radialGradient id="au-glow">
            <stop offset="0%" stopColor="#FFE0B5" stopOpacity=".8" />
            <stop offset="100%" stopColor="#FFE0B5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <motion.ellipse
          cx="1100"
          cy="520"
          rx="360"
          ry="260"
          fill="url(#au-glow)"
          animate={reduce ? undefined : { x: [0, -60, 30, 0], y: [0, 30, -20, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />

        <g className="aurora__blur">
          <motion.path stroke="url(#au-a)" strokeWidth="130" {...flow(ribbonTop, 22)} />
          <motion.path stroke="url(#au-b)" strokeWidth="115" {...flow(ribbonBottom, 26, 2)} />
        </g>
      </svg>
    </motion.div>
  );
}
