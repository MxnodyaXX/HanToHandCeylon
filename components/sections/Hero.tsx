"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { campaigns, images } from "@/data/site";
import { heroShape } from "@/lib/shapes";
import { useLoaded } from "@/components/layout/Providers";
import { Notched } from "@/components/ui/Notched";
import { Counter, CtaButton, ease } from "@/components/ui/motion";

/* Smooth ease-in-out: starts gently, speeds up, then settles softly. */
const inOut = [0.65, 0, 0.35, 1] as const;

type Word = { t: string; em?: boolean };

/* A headline line whose words glide in one by one from one side, with a soft motion blur. */
function Sweep({ words, from, show, delay }: { words: Word[]; from: "left" | "right"; show: boolean; delay: number }) {
  const dir = from === "left" ? -1 : 1;
  // the word that travels furthest leads, so words never cross each other
  const order = from === "left" ? words.map((_, i) => words.length - 1 - i) : words.map((_, i) => i);
  return (
    <span className="hero2__line">
      {words.map((w, i) => {
        const Tag = w.em ? motion.em : motion.span;
        return (
          <Fragment key={w.t}>
            <Tag
              className="hero2__word"
              initial={{ opacity: 0, x: `${dir * 45}vw`, filter: "blur(12px)" }}
              animate={show ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.5, ease: inOut, delay: delay + order[i] * 0.12 }}
            >
              {w.t}
            </Tag>
            {i < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </span>
  );
}

const fadeIn = (show: boolean, delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: show ? { opacity: 1, y: 0, filter: "blur(0px)" } : {},
  transition: { duration: 0.9, ease, delay },
});

export function Hero() {
  const loaded = useLoaded();
  const ref = useRef<HTMLElement>(null);

  // As you scroll away, the photo slowly zooms and drifts (subtle depth)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="hero2 container" id="home">
      <div className="hero2__head">
        <motion.span className="tag" {...fadeIn(loaded, 0.1)}>
          Non-Profit &amp; Donation · Sri Lanka
        </motion.span>

        <h1 className="hero2__title">
          <Sweep from="right" show={loaded} delay={0.15} words={[{ t: "Your" }, { t: "Kindness", em: true }, { t: "is" }]} />
          <Sweep from="left" show={loaded} delay={0.3} words={[{ t: "Their" }, { t: "Opportunity", em: true }]} />
        </h1>

        <motion.p className="hero2__lead" {...fadeIn(loaded, 0.55)}>
          Hand to Hand Ceylon brings food, school books, medicine and hope to families across Sri Lanka — one hand gives,
          another receives.
        </motion.p>
      </div>

      <motion.div
        className="hero2__stage"
        initial={{ opacity: 0, y: 70, filter: "blur(16px)" }}
        animate={loaded ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 1.2, ease, delay: 0.45 }}
      >
        <Notched shape={heroShape} className="hero2__frame">
          <motion.div className="hero2__img" style={{ scale: imgScale, y: imgY }}>
            <Image src={images.heroWide} alt="Volunteers sharing a moment with children" fill sizes="100vw" preload />
          </motion.div>
        </Notched>

        {/* sits in the V-notch */}
        <div className="hero2__ctas">
          <CtaButton href="#donate">Donate Now</CtaButton>
          <Link href="/about" className="ghost-btn">
            About Us
          </Link>
        </div>

        {/* sit in the bottom cut-out corners */}
        <div className="hero2__badge hero2__badge--l">
          <div className="avatars">
            {images.avatars.map((src) => (
              <Image key={src} src={src} alt="" width={40} height={40} />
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

        <div className="hero2__badge hero2__badge--r">
          <div>
            <strong>
              <Counter value={25} start={loaded} />
            </strong>
            <small>Districts reached</small>
          </div>
          <div className="avatars">
            {campaigns.slice(0, 3).map((c) => (
              <Image key={c.img} src={c.img} alt="" width={40} height={40} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
