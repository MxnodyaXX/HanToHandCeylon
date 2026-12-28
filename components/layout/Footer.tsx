"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { contact } from "@/data/site";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/motion";
import { Socials } from "@/components/ui/Socials";

export function Footer() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <Reveal className="footer__brand">
          <Image src="/logo.png" alt="Hand to Hand Ceylon" width={114} height={72} />
          <p>Together, hand in hand, we lift Sri Lanka — one family, one school, one village at a time.</p>
          <Socials />
        </Reveal>
        <Reveal delay={0.08}>
          <h4>Menu</h4>
          <Link href="/about">About Us</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/donations">Donations</Link>
          <Link href="/contact">Contact Us</Link>
        </Reveal>
        <Reveal delay={0.16}>
          <h4>Contact</h4>
          <p>{contact.address}</p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
        </Reveal>
        <Reveal delay={0.24}>
          <h4>Newsletter</h4>
          <p>{sent ? "Thank you! You're on the list 🍊" : "Get stories of the change you make."}</p>
          <form className="news" onSubmit={submit}>
            <input type="email" placeholder="Your email" required />
            <motion.button type="submit" aria-label="Subscribe" whileHover={{ rotate: 45 }} whileTap={{ scale: 0.9 }}>
              <Arrow />
            </motion.button>
          </form>
        </Reveal>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Hand to Hand Ceylon. All rights reserved.</span>
        <span>
          Made with <span className="heart">♥</span> in Sri Lanka
        </span>
      </div>
    </footer>
  );
}
