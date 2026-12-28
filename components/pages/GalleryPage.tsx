"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { galleryAll, galleryTags, type GalleryTag } from "@/data/site";
import { useScrollLock } from "@/components/layout/Providers";
import { Crumbs } from "@/components/ui/Crumbs";
import { Glyph } from "@/components/ui/Glyph";
import { CtaButton, Reveal, ease } from "@/components/ui/motion";

type Shot = (typeof galleryAll)[number];

/* ---------- 1. Left-aligned hero with a big count ---------- */
function GalleryHero() {
  const places = new Set(galleryAll.map((g) => g.place)).size;
  return (
    <section className="ga-hero container">
      <div>
        <Crumbs here="Gallery" />
        <Reveal>
          <span className="tag">Gallery</span>
          <h1 className="page-title">
            Moments We <em>Share</em>
          </h1>
        </Reveal>
      </div>
      <Reveal className="ga-hero__side" delay={0.12}>
        <p className="page-lead">
          Real people, real places, real smiles. Every photo here was taken by our volunteers on the ground across Sri Lanka.
        </p>
        <div className="ga-hero__count">
          <div>
            <strong>{galleryAll.length}</strong>
            <small>Moments</small>
          </div>
          <div>
            <strong>{places}</strong>
            <small>Towns &amp; villages</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- 3. Full-screen viewer ---------- */
function Lightbox({ list, index, onClose, onStep }: { list: Shot[]; index: number; onClose: () => void; onStep: (d: 1 | -1) => void }) {
  const shot = list[index];
  const [dir, setDir] = useState<1 | -1>(1);
  const step = useCallback(
    (d: 1 | -1) => {
      setDir(d);
      onStep(d);
    },
    [onStep]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose, step]);

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={shot.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={shot.img}
            className="lightbox__img"
            custom={dir}
            initial={{ opacity: 0, x: dir * 80, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: dir * -80, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) step(1);
              else if (info.offset.x > 70) step(-1);
            }}
          >
            <Image src={shot.img} alt={shot.title} fill sizes="90vw" draggable={false} />
          </motion.div>
        </AnimatePresence>
        <div className="lightbox__bar">
          <div>
            <strong>{shot.title}</strong>
            <span>
              {shot.place} · {shot.tag}
            </span>
          </div>
          <span className="lightbox__count">
            {index + 1} / {list.length}
          </span>
        </div>
      </div>
      <button className="lb-btn lb-btn--close" aria-label="Close" onClick={onClose}>
        <Glyph name="close" />
      </button>
      <button className="lb-btn lb-btn--prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
        <Glyph name="left" />
      </button>
      <button className="lb-btn lb-btn--next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
        <Glyph name="right" />
      </button>
    </motion.div>,
    document.body
  );
}

/* ---------- 2. Filter + masonry ---------- */
function Masonry() {
  const [tag, setTag] = useState<GalleryTag>("All");
  const [open, setOpen] = useState<number | null>(null);
  const lock = useScrollLock();
  const list = galleryAll.filter((g) => tag === "All" || g.tag === tag);

  const show = (i: number) => {
    setOpen(i);
    lock(true);
  };
  const close = useCallback(() => {
    setOpen(null);
    lock(false);
  }, [lock]);
  const stepBy = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  useEffect(() => () => lock(false), [lock]); // never leave the page locked

  return (
    <section className="container masonry-wrap">
      <Reveal className="chips chips--scroll">
        {galleryTags.map((t) => (
          <button key={t} className={`chip ${t === tag ? "active" : ""}`} onClick={() => setTag(t)}>
            {t === tag && <motion.span layoutId="galChip" className="chip__bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="chip__label">{t}</span>
          </button>
        ))}
      </Reveal>

      <motion.div layout className="masonry">
        <AnimatePresence mode="popLayout">
          {list.map((g, i) => (
            <motion.button
              layout
              key={g.img}
              className={`shot shot--${g.shape}`}
              onClick={() => show(i)}
              aria-label={`Open photo: ${g.title}`}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
              transition={{ duration: 0.7, ease, delay: (i % 3) * 0.08 }}
            >
              <Image src={g.img} alt={g.title} fill sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw" className="shot__img" />
              <span className="shot__info">
                <span>
                  <strong>{g.title}</strong>
                  <small>
                    <Glyph name="pin" /> {g.place}
                  </small>
                </span>
                <span className="shot__open">
                  <Glyph name="expand" />
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>{open !== null && list[open] && <Lightbox list={list} index={open} onClose={close} onStep={stepBy} />}</AnimatePresence>
    </section>
  );
}

/* ---------- 4. Simple centred closing note ---------- */
function ShareNote() {
  return (
    <section className="container share">
      <Reveal className="share__inner">
        <span className="share__icon">
          <Glyph name="heart" />
        </span>
        <h2>
          Volunteered With Us? <br />
          <em>Share</em> Your Moment.
        </h2>
        <p className="section-sub">Send us your photos from the field and we may feature them here.</p>
        <CtaButton href="/contact">Send Your Photos</CtaButton>
      </Reveal>
    </section>
  );
}

export function GalleryPage() {
  return (
    <main>
      <GalleryHero />
      <Masonry />
      <ShareNote />
    </main>
  );
}
