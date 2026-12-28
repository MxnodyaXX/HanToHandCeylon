"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact, contactTopics } from "@/data/site";
import { burst } from "@/lib/burst";
import { cornerShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { Crumbs } from "@/components/ui/Crumbs";
import { Glyph, type GlyphName } from "@/components/ui/Glyph";
import { Socials } from "@/components/ui/Socials";
import { Item, Reveal, Stagger, ease } from "@/components/ui/motion";

/* ---------- 1. Small centred hero ---------- */
function ContactHero() {
  return (
    <section className="ct-hero container">
      <Crumbs here="Contact Us" />
      <Reveal>
        <span className="tag">Contact Us</span>
        <h1 className="page-title">
          Let&apos;s Work <em>Hand in Hand</em>
        </h1>
        <p className="page-lead">
          Want to volunteer, partner with us, or ask about a donation? Send us a message — a real person replies within one
          working day.
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- 2a. Info cards ---------- */
const info: { icon: GlyphName; label: string; value: string; href?: string }[] = [
  { icon: "pin", label: "Visit us", value: contact.address },
  { icon: "phone", label: "Call us", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  { icon: "mail", label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
  { icon: "clock", label: "Office hours", value: contact.hours },
];

function InfoColumn() {
  return (
    <div className="ct-info">
      <Stagger className="ct-info__cards" gap={0.1}>
        {info.map((c) => {
          const body = (
            <>
              <span className="ct-info__icon">
                <Glyph name={c.icon} />
              </span>
              <span>
                <small>{c.label}</small>
                <strong>{c.value}</strong>
              </span>
            </>
          );
          return (
            <Item key={c.label}>
              {c.href ? (
                <a href={c.href} className="ct-card ct-card--link">
                  {body}
                  <Glyph name="right" className="ct-card__go" />
                </a>
              ) : (
                <div className="ct-card">{body}</div>
              )}
            </Item>
          );
        })}
      </Stagger>
      <Reveal className="ct-follow" delay={0.2}>
        <strong>Follow our work</strong>
        <Socials />
      </Reveal>
    </div>
  );
}

/* ---------- 2b. Message form ---------- */
function MessageForm() {
  const [topic, setTopic] = useState(contactTopics[0]);
  const [sent, setSent] = useState<string | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") || "").split(" ")[0];
    const r = e.currentTarget.querySelector("button[type=submit]")!.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 10);
    e.currentTarget.reset();
    setSent(name || "friend");
  };

  return (
    <Reveal className="ct-form" x={50} y={0} delay={0.1}>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            className="ct-done"
            initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <motion.span
              className="ct-done__tick"
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
            >
              <Glyph name="check" />
            </motion.span>
            <h3>Thank you, {sent}!</h3>
            <p>Your message is on its way. We will get back to you within one working day.</p>
            <button className="ghost-btn" onClick={() => setSent(null)}>
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(6px)" }}>
            <h3>Send Us a Message</h3>
            <div className="ct-topics" role="radiogroup" aria-label="Topic">
              {contactTopics.map((t) => (
                <button type="button" role="radio" aria-checked={t === topic} key={t} className={t === topic ? "active" : ""} onClick={() => setTopic(t)}>
                  {t === topic && <motion.span layoutId="topicBg" className="chip__bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="chip__label">{t}</span>
                </button>
              ))}
            </div>
            <input type="hidden" name="topic" value={topic} />
            <div className="field-row">
              <label className="field">
                <span>Full name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="field">
              <span>Phone (optional)</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder={topic === "Volunteer" ? "Tell us a little about yourself and when you are free…" : "How can we help?"}
              />
            </label>
            <motion.button type="submit" className="submit-btn" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              Send Message <Glyph name="send" />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

/* ---------- 3. Map in a notched frame ---------- */
function MapBlock() {
  return (
    <section className="container ct-map">
      <Reveal y={60} className="ct-map__wrap">
        <Notched shape={cornerShape} className="ct-map__frame">
          <iframe
            title="Hand to Hand Ceylon office location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Notched>
        <a
          className="ring-badge ring-badge--link"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Open in Google Maps"
        >
          <span className="ring-badge__core">
            <Glyph name="pin" />
          </span>
        </a>
        <div className="ct-map__card">
          <small>Our office</small>
          <strong>{contact.address}</strong>
        </div>
      </Reveal>
    </section>
  );
}

export function ContactPage() {
  return (
    <main>
      <ContactHero />
      <section className="container ct-main">
        <InfoColumn />
        <MessageForm />
      </section>
      <MapBlock />
    </main>
  );
}
