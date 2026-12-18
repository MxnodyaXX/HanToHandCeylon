"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { categories } from "@/data/site";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [3, -3]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * 2.2 * (delta / 1000);
    if (factor.get() < 0) dir.current = 1;
    else if (factor.get() > 0) dir.current = -1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  const items = [...categories, ...categories];
  return (
    <div className="marquee-wrap" aria-hidden="true">
    <div className="marquee">
      <motion.div className="marquee__track" style={{ x, skewX: skew }}>
        {items.map((c, i) => (
          <span className="marquee__item" key={i}>
            <span>{c}</span>
            <i className="marquee__dot" />
          </span>
        ))}
      </motion.div>
    </div>
    </div>
  );
}
