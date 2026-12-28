"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { gallery } from "@/data/site";
import { pillShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { CtaButton, Item, Photo, Reveal, Stagger } from "@/components/ui/motion";

// Each card drifts at its own speed while the section scrolls past (px over the whole pass)
const drift = [-36, 24, -14, 40];

function Card({ item, i, progress }: { item: (typeof gallery)[number]; i: number; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [drift[i % drift.length], -drift[i % drift.length]]);
  return (
    <Item className={`gallery2__item gallery2__item--${i}`}>
      <motion.div className="card-media" style={{ y }}>
        <Notched shape={pillShape} className="card-notch">
          <Photo src={item.img} className="gallery2__ph" sizes="(max-width: 760px) 50vw, 300px" />
        </Notched>
        <span className="card-pill">
          <b>{item.title}</b>
          <span className="card-pill__place"> · {item.place}</span>
        </span>
      </motion.div>
    </Item>
  );
}

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section className="gallery container" id="gallery" ref={ref}>
      <Reveal className="section-top section-top--center">
        <span className="tag">Gallery</span>
        <h2>
          Moments of <em>Kindness</em>, <br />
          Hand to Hand
        </h2>
        <p className="section-sub">Real moments from our campaigns across the island.</p>
      </Reveal>
      <Stagger className="gallery2" gap={0.12}>
        {gallery.map((g, i) => (
          <Card key={g.title} item={g} i={i} progress={scrollYProgress} />
        ))}
      </Stagger>
      <Reveal className="section-more">
        <CtaButton href="/gallery">View Full Gallery</CtaButton>
      </Reveal>
    </section>
  );
}
