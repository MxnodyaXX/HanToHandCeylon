"use client";

import { gallery } from "@/data/site";
import { Item, Photo, Reveal, Stagger } from "@/components/ui/motion";

export function Gallery() {
  return (
    <section className="gallery container" id="gallery">
      <Reveal className="section-top section-top--center">
        <span className="tag">Gallery</span>
        <h2>
          Moments of Kindness, <br />
          Hand to Hand
        </h2>
      </Reveal>
      <Stagger className="gallery__grid" gap={0.1}>
        <Item className="g1">
          <Photo src={gallery[0]} className="g-ph" sizes="500px" />
        </Item>
        <Item className="g2">
          <Photo src={gallery[1]} className="g-ph" sizes="350px" />
        </Item>
        <Item className="g3 gallery__orange">
          <small>01</small>
          <h3>Food Drive, Kandy</h3>
          <p>800 ration packs delivered in one weekend.</p>
        </Item>
        <Item className="g4">
          <Photo src={gallery[2]} className="g-ph" sizes="350px" />
        </Item>
        <Item className="g5">
          <Photo src={gallery[3]} className="g-ph" sizes="350px" />
        </Item>
      </Stagger>
    </section>
  );
}
