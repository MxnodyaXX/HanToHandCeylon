"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { featuredProject as fp, lkr, projectSteps, projects, stats, type Project } from "@/data/site";
import { labelShape, pillShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { Crumbs } from "@/components/ui/Crumbs";
import { Glyph } from "@/components/ui/Glyph";
import { Bar, Counter, CtaButton, Item, Photo, Reveal, Stagger, ease } from "@/components/ui/motion";

/* ---------- 1. Centred hero + numbers strip ---------- */
function ProjectsHero() {
  const nums = [...stats, { value: 25, suffix: "", label: "Districts" }];
  return (
    <section className="pr-hero container">
      <Crumbs here="Projects" />
      <Reveal className="pr-hero__head">
        <span className="tag">Our Projects</span>
        <h1 className="page-title">
          Projects That <em>Change</em> Lives
        </h1>
        <p className="page-lead">
          Every project starts with a village telling us what it needs. Here is what your kindness is building right now —
          and what it has already built.
        </p>
      </Reveal>
      <Stagger className="numstrip" gap={0.1}>
        {nums.map((s) => (
          <Item className="numstrip__cell" key={s.label}>
            <strong>
              <Counter value={s.value} suffix={s.suffix} />
            </strong>
            <small>{s.label}</small>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------- 2. Featured project — wide frame with a label tab ---------- */
function Featured() {
  const pct = Math.round(((fp.raised ?? 0) / (fp.goal ?? 1)) * 100);
  return (
    <section className="container featured">
      <Reveal y={60}>
        <Notched shape={labelShape} className="featured__frame">
          <div className="featured__grid">
            <Photo src={fp.img} alt={fp.title} className="featured__ph" sizes="(max-width: 1024px) 100vw, 640px" />
            <div className="featured__body">
              <div className="meta">
                <span>
                  <Glyph name="pin" /> {fp.place}
                </span>
                <span>
                  <Glyph name="users" /> {fp.people}
                </span>
              </div>
              <h2>{fp.title}</h2>
              <p>{fp.text}</p>
              <div className="featured__progress">
                <div className="featured__nums">
                  <span>
                    <b>{lkr(fp.raised ?? 0)}</b> raised
                  </span>
                  <span>{pct}%</span>
                </div>
                <Bar percent={pct} />
                <small>Goal {lkr(fp.goal ?? 0)}</small>
              </div>
              <CtaButton href="/donations" size="lg">
                Support This Project
              </CtaButton>
            </div>
          </div>
        </Notched>
        {/* sits in the cut-out tab */}
        <span className="featured__label">
          <i className="live-dot" /> Featured Project · {fp.year}
        </span>
      </Reveal>
    </section>
  );
}

/* ---------- 3. Filterable project list ---------- */
const filters = ["All", "Ongoing", "Completed"] as const;

function ProjectCard({ p }: { p: Project }) {
  const pct = p.goal ? Math.round(((p.raised ?? 0) / p.goal) * 100) : 100;
  return (
    <motion.article
      layout
      className="proj"
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
      transition={{ duration: 0.55, ease }}
    >
      <div className="card-media">
        <Notched shape={pillShape} className="card-notch">
          <Photo src={p.img} alt={p.title} className="proj__ph" sizes="(max-width: 760px) 100vw, 420px" />
        </Notched>
        <span className="card-pill">
          <b>{p.tag}</b>· {p.place}
        </span>
        <span className={`status status--${p.status.toLowerCase()}`}>
          {p.status === "Completed" ? <Glyph name="check" /> : <i className="live-dot" />}
          {p.status}
        </span>
      </div>
      <div className="proj__body">
        <div className="proj__year">
          <Glyph name="calendar" /> {p.year}
          <span>·</span>
          <Glyph name="users" /> {p.people}
        </div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        {p.goal ? (
          <>
            <Bar percent={pct} />
            <div className="cause__nums">
              <span>
                Raised <b>{lkr(p.raised ?? 0)}</b>
              </span>
              <span>
                Goal <b>{lkr(p.goal)}</b>
              </span>
            </div>
          </>
        ) : (
          <div className="proj__done">
            <Glyph name="shield" /> Report published
          </div>
        )}
      </div>
    </motion.article>
  );
}

function ProjectList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.status === filter);

  return (
    <section className="container plist">
      <div className="section-top">
        <Reveal>
          <span className="tag">All Projects</span>
          <h2>
            Where Your Help <br />
            Is <em>Going</em>
          </h2>
        </Reveal>
        <Reveal className="chips" delay={0.1}>
          {filters.map((f) => (
            <button key={f} className={`chip ${f === filter ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f === filter && <motion.span layoutId="projChip" className="chip__bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="chip__label">
                {f}
                <em>{f === "All" ? projects.length : projects.filter((p) => p.status === f).length}</em>
              </span>
            </button>
          ))}
        </Reveal>
      </div>

      <motion.div layout className="plist__grid">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ---------- 4. How a project works ---------- */
function Steps() {
  return (
    <section className="steps">
      <div className="container">
        <Reveal className="section-top section-top--center">
          <span className="tag">How It Works</span>
          <h2>
            From a Village&apos;s Need <br />
            to a <em>Finished</em> Project
          </h2>
        </Reveal>
        <Stagger className="steps__row" gap={0.15}>
          {projectSteps.map((s, i) => (
            <Item className="step" key={s.title}>
              <span className="step__num">{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- 5. Dark split call to action ---------- */
function IdeaCta() {
  return (
    <section className="container idea">
      <Reveal className="idea__card" y={60}>
        <div className="idea__icon">
          <Glyph name="target" />
        </div>
        <div className="idea__text">
          <h2>Know a Village That Needs a Hand?</h2>
          <p>Tell us about a school, a family or a community near you. Our team will visit and plan the next project together.</p>
        </div>
        <CtaButton href="/contact" variant="white" size="lg">
          Suggest a Project
        </CtaButton>
      </Reveal>
    </section>
  );
}

export function ProjectsPage() {
  return (
    <main>
      <ProjectsHero />
      <Featured />
      <ProjectList />
      <Steps />
      <IdeaCta />
    </main>
  );
}
