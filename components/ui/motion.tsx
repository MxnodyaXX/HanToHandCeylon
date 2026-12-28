"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { burst } from "@/lib/burst";
import { Arrow } from "./Icons";

export const ease = [0.2, 0.7, 0.2, 1] as const;

const MotionLink = motion.create(Link);

/* ---------- Fade-up on scroll ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  x = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Staggered group ---------- */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 44, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

export function Stagger({
  children,
  className,
  gap = 0.12,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

/* ---------- Card that tilts toward the mouse (also a stagger item) ---------- */
export function TiltItem({
  children,
  className,
  max = 8,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const rx = useSpring(0, { stiffness: 220, damping: 18 });
  const ry = useSpring(0, { stiffness: 220, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={className}
      variants={itemVariants}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Photo: clip-path reveal + scroll parallax + hover zoom ---------- */
export function Photo({
  src,
  alt = "",
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
  children,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      className={`ph ${className}`}
      initial={{ clipPath: "inset(14% 14% 14% 14% round 20px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease }}
    >
      <motion.div
        className="ph__inner"
        style={{ y }}
        initial={{ scale: 1.4 }}
        whileInView={{ scale: 1.16 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="ph__img" />
      </motion.div>
      {children}
    </motion.div>
  );
}

/* ---------- Number that counts up when visible ---------- */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  start = true,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  start?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !start || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = prefix + Math.round(v).toLocaleString("en-LK") + suffix),
    });
    return () => controls.stop();
  }, [inView, start, value, suffix, prefix]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}

/* ---------- Progress bar that fills when visible ---------- */
export function Bar({ percent }: { percent: number }) {
  return (
    <div className="bar">
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: `${percent}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease, delay: 0.2 }}
      />
    </div>
  );
}

/* ---------- Magnetic wrapper ---------- */
export function useMagnetic(strength = 0.3) {
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 });
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength * 1.2);
  };
  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { style: { x, y }, onMouseMove, onMouseLeave };
}

/* ---------- Orange pill button + arrow circle ---------- */
export function CtaButton({
  href,
  children,
  size,
  variant,
  hideLabelOnMobile,
  onClick,
}: {
  href: string;
  children: ReactNode;
  size?: "lg";
  variant?: "white";
  hideLabelOnMobile?: boolean;
  onClick?: () => void;
}) {
  const mag = useMagnetic(0.25);
  const cls = ["cta-btn", size && "cta-btn--lg", variant && "cta-btn--white", hideLabelOnMobile && "cta-btn--compact"]
    .filter(Boolean)
    .join(" ");

  const props = {
    className: cls,
    ...mag,
    whileTap: { scale: 0.94 },
    onClick: (e: MouseEvent) => {
      burst(e.clientX, e.clientY, 8);
      onClick?.();
    },
  };
  const inner = (
    <>
      <span className="cta-btn__label">{children}</span>
      <span className="cta-btn__icon">
        <Arrow />
      </span>
    </>
  );

  // "#section" links stay on the page (smooth-scrolled by Lenis); "/page" links use Next's router
  return href.startsWith("#") ? (
    <motion.a href={href} {...props}>
      {inner}
    </motion.a>
  ) : (
    <MotionLink href={href} {...props}>
      {inner}
    </MotionLink>
  );
}
