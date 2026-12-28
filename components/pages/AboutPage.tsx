"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { aboutImages, pillars, stats, team, timeline, values } from "@/data/site";
import { cornerShape, pillShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { Crumbs } from "@/components/ui/Crumbs";
import { Glyph, type GlyphName } from "@/components/ui/Glyph";
import { Counter, CtaButton, Item, Photo, Reveal, Stagger, ease } from "@/components/ui/motion";

/* ---------- 1. Split hero: story on the left, photo with a corner badge on the right ---------- */
function AboutHero() {
  return (
    <section className="ab-hero container">
      <div className="ab-hero__text">
        <Crumbs here="About Us" />
        <Reveal>
          <span className="tag">Who We Are · Since 2016</span>
          <h1 className="page-title">
            Neighbours Helping <em>Neighbours</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="page-lead">
            Hand to Hand Ceylon began with five friends, a borrowed van and forty bags of rice. Today we are a network of
            600+ volunteers carrying food, books and medicine to families in 25 districts — always hand to hand.
          </p>
        </Reveal>
        <Stagger className="ab-hero__stats" gap={0.1}>
          {stats.map((s) => (
            <Item key={s.label}>
              <strong>
                <Counter value={s.value} suffix={s.suffix} />
              </strong>
              <small>{s.label}</small>
            </Item>
          ))}
        </Stagger>
      </div>

      <Reveal className="ab-hero__media" x={50} y={0}>
        <Notched shape={cornerShape} className="ab-hero__frame">
          <Photo src={aboutImages.hero} alt="Hand to Hand Ceylon volunteers" className="ab-hero__ph" sizes="(max-width: 1024px) 100vw, 620px" preload />
        </Notched>
        {/* round badge in the cut-out corner, with slowly turning text */}
        <div className="ring-badge" aria-hidden="true">
          <svg viewBox="0 0 100 100" className="ring-badge__text">
            <defs>
              <path id="ringPath" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
            </defs>
            <text>
              <textPath href="#ringPath">HAND TO HAND · CEYLON · SINCE 2016 ·</textPath>
            </text>
          </svg>
          <span className="ring-badge__core">
            <Glyph name="heart" />
          </span>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- 2. Mission / Vision / Promise — editorial columns ---------- */
function Pillars() {
  return (
    <section className="pillars container">
      <Stagger className="pillars__grid" gap={0.14}>
        {pillars.map((p, i) => (
          <Item className="pillar" key={p.label}>
            <span className="pillar__num">0{i + 1}</span>
            <span className="pillar__label">{p.label}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------- 3. Journey — a line that draws itself as you scroll ---------- */
function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 });

  return (
    <section className="journey2">
      <div className="container">
        <Reveal className="section-top section-top--center">
          <span className="tag">Our Journey</span>
          <h2>
            Ten Years of <em>Small</em> Steps
          </h2>
          <p className="section-sub">From one garage to twenty-five districts — this is how we grew.</p>
        </Reveal>

        <div className="tl" ref={ref}>
          <div className="tl__rail" aria-hidden="true">
            <motion.span className="tl__fill" style={{ scaleY }} />
          </div>
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              className={`tl__item ${i % 2 ? "tl__item--r" : "tl__item--l"}`}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="tl__dot" aria-hidden="true" />
              <div className="tl__card">
                <span className="tl__year">{t.year}</span>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Values — tall photo + four value tiles ---------- */
const valueIcons: GlyphName[] = ["heart", "eye", "users", "hand"];

function Values() {
  return (
    <section className="values container">
      <div className="values__grid">
        <Photo src={aboutImages.hands} alt="Many hands forming a heart" className="values__ph" sizes="(max-width: 1024px) 100vw, 440px">
          <div className="values__quote">
            <p>“No act of kindness, however small, is ever wasted.”</p>
            <small>— Aesop</small>
          </div>
        </Photo>
        <div>
          <Reveal>
            <span className="tag">What We Stand For</span>
            <h2>
              The Values Behind <br />
              Every <em>Hand</em>
            </h2>
          </Reveal>
          <Stagger className="values__tiles" gap={0.1}>
            {values.map((v, i) => (
              <Item className="value" key={v.title}>
                <span className="value__icon">
                  <Glyph name={valueIcons[i]} />
                </span>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Team ---------- */
function Team() {
  return (
    <section className="team container">
      <div className="section-top">
        <Reveal>
          <span className="tag">Our People</span>
          <h2>
            The Hands Behind <br />
            Hand to Hand
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-sub team__note">
            A small core team, supported by hundreds of volunteers who give their weekends to their neighbours.
          </p>
        </Reveal>
      </div>
      <Stagger className="team__grid" gap={0.1}>
        {team.map((m) => (
          <Item className="member" key={m.name}>
            <div className="card-media">
              <Notched shape={pillShape} className="card-notch">
                <Photo src={m.img} alt={m.name} className="member__ph" sizes="(max-width: 760px) 50vw, 300px" />
              </Notched>
              <span className="card-pill">{m.role}</span>
            </div>
            <h4>{m.name}</h4>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------- 6. Closing call to action ---------- */
function JoinBand() {
  return (
    <section className="container join">
      <Reveal className="join__card" y={60}>
        <div>
          <span className="tag tag--light">Be Part of It</span>
          <h2>Lend a Hand This Season</h2>
          <p>Give an hour, a skill or a gift — every hand makes the chain stronger.</p>
        </div>
        <div className="join__btns">
          <CtaButton href="/donations" variant="white" size="lg">
            Donate Now
          </CtaButton>
          <CtaButton href="/contact" variant="white">
            Volunteer With Us
          </CtaButton>
        </div>
      </Reveal>
    </section>
  );
}

export function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Pillars />
      <Journey />
      <Values />
      <Team />
      <JoinBand />
    </main>
  );
}
