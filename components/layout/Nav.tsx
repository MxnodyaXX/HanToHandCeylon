"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { navLinks } from "@/data/site";
import { CtaButton, ease } from "@/components/ui/motion";
import { useLoaded } from "@/components/layout/Providers";

export function Nav() {
  const loaded = useLoaded();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 10);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu whenever the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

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
            <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""}>
              {l.label}
              {isActive(l.href) && <motion.span layoutId="navDot" className="nav__dot" />}
            </Link>
          ))}
          <Link href="/contact" className={`only-mobile ${isActive("/contact") ? "active" : ""}`}>
            Contact Us
          </Link>
        </nav>

        <Link href="/" className="nav__logo" aria-label="Hand to Hand Ceylon home">
          <Image src="/logo.png" alt="Hand to Hand Ceylon" width={89} height={56} preload />
        </Link>

        <div className="nav__right">
          <Link href="/contact" className={`nav__contact ${isActive("/contact") ? "active" : ""}`}>
            Contact Us
          </Link>
          <CtaButton href="/donations" hideLabelOnMobile>
            Donate Now
          </CtaButton>
          <button className={`nav__toggle ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
