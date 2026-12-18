"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue, type Variants } from "motion/react";
import { images } from "@/data/site";
import { burst } from "@/lib/burst";
import { useLoaded } from "@/components/layout/Providers";
import { Arrow } from "@/components/ui/Icons";
import { Counter, CtaButton, Photo, ease } from "@/components/ui/motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.35 + i * 0.1 } }),
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 40 },
  show: (i: number = 0) => ({ opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease, delay: 0.3 + i * 0.12 } }),
};

export function Hero() {
  const loaded = useLoaded();
  const state = loaded ? "show" : "hidden";

  // Mouse parallax for the photo grid
  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 16 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 16 });
  const onMove = (e: MouseEvent) => {
    mx.set((e.clientX / innerWidth - 0.5) * 2);
    my.set((e.clientY / innerHeight - 0.5) * 2);
  };

  return (
    <section className="hero container" id="home" onMouseMove={onMove} onMouseLeave={() => (mx.set(0), my.set(0))}>
      <div className="hero__left">
        <motion.span className="tag" variants={fadeUp} initial="hidden" animate={state} custom={0}>
          Non-Profit &amp; Donation · Sri Lanka
        </motion.span>

        <h1 className="split">
          {[
            <>Your Kindness is</>,
            <>
              Their{" "}
              <span className="hl">
                Opportunity
                <motion.span
                  className="hl__line"
                  initial={{ scaleX: 0 }}
                  animate={loaded ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.9, ease, delay: 1.1 }}
                />
              </span>
            </>,
          ].map((line, i) => (
            <span className="line" key={i}>
              <motion.span
                initial={{ y: "110%" }}
                animate={loaded ? { y: 0 } : {}}
                transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="lead" variants={fadeUp} initial="hidden" animate={state} custom={2}>
          Hand to Hand Ceylon brings food, school books, medicine and hope to families across Sri Lanka. One hand gives,
          another receives — and together, a whole community rises.
        </motion.p>

        <motion.div variants={fadeUp} initial="hidden" animate={state} custom={3}>
          <CtaButton href="#donate" size="lg">
            Donate Now
          </CtaButton>
        </motion.div>

        <motion.div className="hero__meta" variants={fadeUp} initial="hidden" animate={state} custom={4}>
          <div className="donors">
            <div className="avatars">
              {images.avatars.map((src) => (
                <Image key={src} src={src} alt="" width={42} height={42} />
              ))}
              <span className="avatars__plus">+</span>
            </div>
            <div>
              <strong>
                <Counter value={1200} suffix="+" start={loaded} />
              </strong>
              <small>Happy donors</small>
            </div>
          </div>

          <div className="follow">
            <small>Follow Us :</small>
            <div className="follow__icons">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className={s.orange ? "is-orange" : ""}
                  whileHover={{ y: -5, rotate: -10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bento grid — every piece moves its own way */}
      <div className="bento">
        <div className="bento__col">
          <Piece mx={mx} my={my} depth={{ x: -22, y: -16, r: -2 }} float="float-a" state={state} custom={0}>
            <Photo src={images.heroKids} alt="Children smiling together" className="bento__a kb-a" sizes="300px" priority />
          </Piece>
          <Piece mx={mx} my={my} depth={{ x: 14, y: 8, r: 3 }} float="float-b" state={state} custom={2}>
            <motion.a
              href="#causes"
              className="price-pill"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => burst(e.clientX, e.clientY)}
            >
              <strong>Rs. 1,000</strong>
              <span>
                A Book,
                <br />A Chance.
              </span>
            </motion.a>
          </Piece>
          <Piece mx={mx} my={my} depth={{ x: -30, y: 18, r: 1.5 }} float="float-c" state={state} custom={3}>
            <Photo src={images.heroPacking} alt="Volunteers packing donations" className="bento__c kb-c" sizes="300px" />
          </Piece>
        </div>

        <div className="bento__col">
          <Piece mx={mx} my={my} depth={{ x: 20, y: -22, r: -3 }} float="float-d" state={state} custom={1}>
          <motion.div className="journey" whileHover={{ y: -6, rotate: -1 }}>
            <div className="journey__top">
              <span className="journey__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-4.5-9-9.5C1.6 7.8 4 4.5 7.3 4.5c2 0 3.4 1.2 4.7 2.8 1.3-1.6 2.7-2.8 4.7-2.8 3.3 0 5.7 3.3 4.3 7-2 5-9 9.5-9 9.5z" />
                </svg>
              </span>
              <a href="#about">
                Read More <Arrow />
              </a>
            </div>
            <h3>Start Their Journey with Your Support</h3>
            <p>Every gift helps a child stay in school and a family stay strong.</p>
          </motion.div>
          </Piece>
          <Piece mx={mx} my={my} depth={{ x: -12, y: 26, r: 2 }} float="float-e" state={state} custom={4} grow>
            <Photo src={images.heroChild} alt="A smiling child" className="bento__d kb-d" sizes="300px" />
          </Piece>
        </div>
      </div>
    </section>
  );
}

/* One bento piece = 3 layers so the motions never fight:
   1) pop-in entrance  2) its own mouse parallax (depth/direction/rotation)  3) its own idle float loop */
function Piece({
  children,
  mx,
  my,
  depth,
  float,
  state,
  custom,
  grow,
}: {
  children: React.ReactNode;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: { x: number; y: number; r: number };
  float: string;
  state: string;
  custom: number;
  grow?: boolean;
}) {
  const x = useTransform(mx, (v) => v * depth.x * 0.6);
  const y = useTransform(my, (v) => v * depth.y * 0.6);
  const rotate = useTransform(mx, (v) => v * depth.r * 0.5);
  return (
    <motion.div className={`piece ${grow ? "piece--grow" : ""}`} variants={pop} initial="hidden" animate={state} custom={custom}>
      <motion.div className="piece__layer" style={{ x, y, rotate }}>
        <div className={`piece__layer ${float}`}>{children}</div>
      </motion.div>
    </motion.div>
  );
}

const socials = [
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 7.5s-.2-1.7-1-2.4c-.9-1-1.9-1-2.4-1C16.3 4 12 4 12 4s-4.3 0-7.6.1c-.5.1-1.5.1-2.4 1-.7.7-1 2.4-1 2.4S1 9.4 1 11.4v1.8c0 1.9.2 3.9.2 3.9s.2 1.7 1 2.4c.9 1 2.1.9 2.6 1 1.9.2 7.2.2 7.2.2s4.3 0 7.6-.2c.5-.1 1.5-.1 2.4-1 .7-.7 1-2.4 1-2.4s.2-1.9.2-3.9v-1.8c0-1.9-.2-3.9-.2-3.9zM9.7 15.5V8.8l6.5 3.4-6.5 3.3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 3c.4 2.2 1.8 3.7 4 4v3.2c-1.5 0-2.9-.4-4-1.2v6.5a6 6 0 1 1-6-6h.5v3.3a2.8 2.8 0 1 0 2.3 2.7V3z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    orange: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.8c0-.5.3-.8 1-.8z" />
      </svg>
    ),
  },
];
