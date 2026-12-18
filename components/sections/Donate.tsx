"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { lkr, amounts } from "@/data/site";
import { burst } from "@/lib/burst";
import { CtaButton, Reveal } from "@/components/ui/motion";

export function Donate() {
  const [amount, setAmount] = useState(2500);
  const [monthly, setMonthly] = useState(false);

  return (
    <section className="donate container" id="donate">
      <Reveal className="donate__card" y={50}>
        <div>
          <span className="tag">Donate Today</span>
          <h2>
            Small Hands, <br />
            Big Change.
          </h2>
          <p>Pick an amount — 100% goes to the cause you choose.</p>
        </div>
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
          <CtaButton href="#contact" variant="white" size="lg">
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
      </Reveal>
    </section>
  );
}
