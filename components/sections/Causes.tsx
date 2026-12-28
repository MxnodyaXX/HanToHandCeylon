"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { campaigns, lkr } from "@/data/site";
import { pillShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { Bar, Photo, Reveal, Stagger, TiltItem, useMagnetic } from "@/components/ui/motion";

function RoundBtn({ dir, onClick, orange }: { dir: 1 | -1; onClick: () => void; orange?: boolean }) {
  const mag = useMagnetic(0.35);
  return (
    <motion.button
      className={`round ${orange ? "round--orange" : ""}`}
      aria-label={dir > 0 ? "Next" : "Previous"}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      {...mag}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d={dir > 0 ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} />
      </svg>
    </motion.button>
  );
}

export function Causes() {
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".cause");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section className="causes" id="causes">
      <div className="container">
        <div className="section-top">
          <Reveal>
            <span className="tag">Give What You Can</span>
            <h2>
              Give What You Can, <br />
              Change What You Can
            </h2>
          </Reveal>
          <Reveal className="arrows" delay={0.15}>
            <Link href="/projects" className="text-link">
              All projects
            </Link>
            <RoundBtn dir={-1} onClick={() => slide(-1)} />
            <RoundBtn dir={1} onClick={() => slide(1)} orange />
          </Reveal>
        </div>

        <Stagger className="causes__track" gap={0.12}>
          <div className="causes__inner" ref={track}>
            {campaigns.map((c) => {
              const pct = Math.round((c.raised / c.goal) * 100);
              return (
                <TiltItem className="cause" key={c.title}>
                  <div className="card-media">
                    <Notched shape={pillShape} className="card-notch">
                      <Photo src={c.img} className="cause__img" sizes="380px">
                        <span className="cause__pct">{pct}%</span>
                      </Photo>
                    </Notched>
                    <span className="card-pill">{c.tag}</span>
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <Bar percent={pct} />
                  <div className="cause__nums">
                    <span>
                      Raised <b>{lkr(c.raised)}</b>
                    </span>
                    <span>
                      Goal <b>{lkr(c.goal)}</b>
                    </span>
                  </div>
                </TiltItem>
              );
            })}
          </div>
        </Stagger>
      </div>
    </section>
  );
}
