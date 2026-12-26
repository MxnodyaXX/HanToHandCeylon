"use client";

import { motion } from "motion/react";

/* Social links (placeholder URLs — replace "#" with the real pages). */
export const socials = [
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 7.5s-.2-1.7-1-2.4c-.9-1-1.9-1-2.4-1C16.3 4 12 4 12 4s-4.3 0-7.6.1c-.5.1-1.5.1-2.4 1-.7.7-1 2.4-1 2.4S1 9.4 1 11.4v1.8c0 1.9.2 3.9.2 3.9s.2 1.7 1 2.4c.9 1 2.1.9 2.6 1 1.9.2 7.2.2 7.2.2s4.3 0 7.6-.2c.5-.1 1.5-.1 2.4-1 .7-.7 1-2.4 1-2.4s.2-1.9.2-3.9v-1.8c0-1.9-.2-3.9-.2-3.9zM9.7 15.5V8.8l6.5 3.4-6.5 3.3z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 3c.4 2.2 1.8 3.7 4 4v3.2c-1.5 0-2.9-.4-4-1.2v6.5a6 6 0 1 1-6-6h.5v3.3a2.8 2.8 0 1 0 2.3 2.7V3z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    orange: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.8c0-.5.3-.8 1-.8z" />
      </svg>
    ),
  },
];

export function Socials({ className = "follow__icons" }: { className?: string }) {
  return (
    <div className={className}>
      {socials.map((s) => (
        <motion.a
          key={s.label}
          href="#"
          aria-label={s.label}
          className={s.orange ? "is-orange" : ""}
          whileHover={{ y: -4, rotate: -8 }}
          whileTap={{ scale: 0.9 }}
        >
          {s.icon}
        </motion.a>
      ))}
    </div>
  );
}
