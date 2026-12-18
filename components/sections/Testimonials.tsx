"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { testimonials } from "@/data/site";
import { Reveal, ease } from "@/components/ui/motion";

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [i]);
  const q = testimonials[i];

  return (
    <section className="voices container">
      <div className="voices__grid">
        <Reveal>
          <span className="tag">Kind Words</span>
          <h2>
            What Our Donors <br />
            &amp; Families Say
          </h2>
        </Reveal>
        <Reveal className="quote" delay={0.15}>
          <div className="stars">
            {[0, 1, 2, 3, 4].map((s) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.3 + s * 0.08 }}
              >
                ★
              </motion.span>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease }}
            >
              <blockquote>“{q.text}”</blockquote>
              <div className="quote__who">
                <strong>{q.name}</strong>
                <small>{q.role}</small>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="quote__dots">
            {testimonials.map((_, j) => (
              <button key={j} aria-label={`Testimonial ${j + 1}`} onClick={() => setI(j)}>
                {j === i && <motion.span layoutId="quoteDot" className="quote__dot-active" />}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
