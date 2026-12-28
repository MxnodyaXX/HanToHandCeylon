"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { lkr, amounts, trustPoints } from "@/data/site";
import { burst } from "@/lib/burst";
import { tabShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { CtaButton, Item, Reveal, Stagger } from "@/components/ui/motion";

export function Donate() {
  const [amount, setAmount] = useState(2500);
  const [monthly, setMonthly] = useState(false);

  return (
    <section className="donate container" id="donate">
      <Reveal y={60}>
        <Notched shape={tabShape} className="donate2">
        <div className="donate2__tab">
          <span className="tag">Donate Today</span>
          <h2>
            Small Hands, <em>Big</em> Change.
          </h2>
          <p>Pick an amount — 100% goes to the cause you choose.</p>
        </div>

        <div className="donate2__body">
        <Stagger className="donate2__points" gap={0.12}>
          {trustPoints.map((t, i) => (
            <Item className="point" key={t.title}>
              <span className="point__icon">{pointIcons[i]}</span>
              <div>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            </Item>
          ))}
        </Stagger>

        <div className="donate__form">
          <div className="amounts">
            {amounts.map((a) => (
              <motion.button
                key={a}
                className={a === amount ? "active" : ""}
                whileTap={{ scale: 0.93 }}
                onClick={(e) => {
                  setAmount(a);
                  burst(e.clientX, e.clientY, 6);
                }}
              >
                {a === amount && <motion.span layoutId="amountBg" className="amounts__bg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="amounts__label">{lkr(a)}</span>
              </motion.button>
            ))}
          </div>
          <label className="freq">
            <input type="checkbox" checked={monthly} onChange={(e) => setMonthly(e.target.checked)} />
            <span>Make it monthly</span>
          </label>
          <CtaButton href="/donations" variant="white" size="lg">
            Give{" "}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={amount + String(monthly)}
                className="amount-swap"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {lkr(amount)}
                {monthly ? " / month" : ""}
              </motion.span>
            </AnimatePresence>
          </CtaButton>
        </div>
        </div>
        </Notched>
      </Reveal>
    </section>
  );
}

const iconProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const pointIcons = [
  // shield + tick: transparency
  <svg key="a" {...iconProps}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>,
  // people: local volunteers
  <svg key="b" {...iconProps}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 4.6a3.2 3.2 0 0 1 0 6.3M21 20c0-2.7-1.6-5-4-5.7" /></svg>,
  // image: real updates
  <svg key="c" {...iconProps}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></svg>,
];
