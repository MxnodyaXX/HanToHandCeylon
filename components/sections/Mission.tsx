"use client";

import { motion } from "motion/react";
import { features, images, stats } from "@/data/site";
import { Arrow } from "@/components/ui/Icons";
import { Counter, Item, Photo, Reveal, Stagger } from "@/components/ui/motion";

export function Mission() {
  return (
    <section className="mission container" id="about">
      <div className="mission__head">
        <Reveal className="mission__note">
          <motion.span className="dot-arrow" whileHover={{ rotate: 45, scale: 1.15 }}>
            <Arrow />
          </motion.span>
          <p>
            Since day one, we have believed that kindness should travel straight from your hand to theirs — no barriers,
            no waste, just real help.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2>
            Because Every Child <br />
            Deserves to Grow
          </h2>
        </Reveal>
      </div>

      <div className="mission__grid">
        <Photo src={images.mission} alt="Volunteers with children" className="mission__img" sizes="(max-width: 1024px) 100vw, 600px">
          <motion.div
            className="float-stat"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.6 }}
          >
            <strong>
              <Counter value={25} />
            </strong>
            <span>
              Districts
              <br />
              reached
            </span>
          </motion.div>
        </Photo>

        <Stagger className="mission__list" gap={0.15}>
          {features.map((f, i) => (
            <Item className="feature" key={f.title}>
              <span className="feature__num">0{i + 1}</span>
              <div>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
            </Item>
          ))}
          <Item className="stat-row">
            {stats.map((s) => (
              <div key={s.label}>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <small>{s.label}</small>
              </div>
            ))}
          </Item>
        </Stagger>
      </div>
    </section>
  );
}
