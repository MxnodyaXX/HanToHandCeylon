"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { images } from "@/data/site";
import { CtaButton, Item, Photo, Stagger } from "@/components/ui/motion";

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [60, 28]);

  return (
    <section className="story container" ref={ref}>
      <motion.div className="story__card" style={{ scale, borderRadius: radius }}>
        <Stagger className="story__text" gap={0.12}>
          <Item>
            <span className="tag tag--light">Real Story</span>
          </Item>
          <Item>
            <h2>
              From Floodwaters <br />
              to Fresh Starts
            </h2>
          </Item>
          <Item>
            <p>
              When the 2024 floods swept through Ratnapura, Nimal&apos;s family lost almost everything. Within 48 hours our
              volunteers arrived with food, clothes and school books — and stayed to help rebuild. Today Nimal is back in
              class, top of his grade.
            </p>
          </Item>
          <Item>
            <CtaButton href="/donations" variant="white">
              Help Another Family
            </CtaButton>
          </Item>
        </Stagger>
        <Photo src={images.story} className="story__img" sizes="(max-width: 1024px) 100vw, 500px" />
      </motion.div>
    </section>
  );
}
