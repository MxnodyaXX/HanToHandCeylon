"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { navLinks } from "@/data/site";
import { CtaButton, ease } from "@/components/ui/motion";
import { useLoaded } from "@/components/layout/Providers";

export function Nav() {
  const loaded = useLoaded();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 10);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -30, opacity: 0 }}
      animate={loaded ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease }}
    >
      <div className="container nav__inner">
        <nav className={`nav__links ${open ? "open" : ""}`}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? "active" : ""} onClick={() => setOpen(false)}>
              {l.label}
              {active === l.href && <motion.span layoutId="navDot" className="nav__dot" />}
            </a>
          ))}
          <a href="#contact" className="only-mobile" onClick={() => setOpen(false)}>
            Contact Us
          </a>
        </nav>

        <a href="#home" className="nav__logo" aria-label="Hand to Hand Ceylon home">
          <Image src="/logo.png" alt="Hand to Hand Ceylon" width={89} height={56} priority />
        </a>

        <div className="nav__right">
          <a href="#contact" className="nav__contact">
            Contact Us
          </a>
          <CtaButton href="#donate" hideLabelOnMobile>
            Donate Now
          </CtaButton>
          <button className={`nav__toggle ${open ? "open" : ""}`} aria-label="Menu" onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
