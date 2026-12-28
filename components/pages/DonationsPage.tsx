"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { allocation, amounts, bank, campaigns, contact, donateCauses, faqs, impactByAmount, lkr, trustPoints } from "@/data/site";
import { burst } from "@/lib/burst";
import { pillShape } from "@/lib/shapes";
import { Notched } from "@/components/ui/Notched";
import { Crumbs } from "@/components/ui/Crumbs";
import { Glyph, type GlyphName } from "@/components/ui/Glyph";
import { Bar, Counter, CtaButton, Item, Photo, Reveal, Stagger, TiltItem, ease } from "@/components/ui/motion";

/* ---------- 1. Hero: promise on the left, the giving form on the right ---------- */
function GiveForm() {
  const [mode, setMode] = useState<"once" | "monthly">("once");
  const [cause, setCause] = useState(donateCauses[0]);
  const [amount, setAmount] = useState(2500);
  const [custom, setCustom] = useState("");
  const value = custom ? Number(custom) || 0 : amount;
  const impact = impactByAmount[value];

  return (
    <div className="give">
      <div className="seg" role="tablist" aria-label="Donation frequency">
        {(["once", "monthly"] as const).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "active" : ""} onClick={() => setMode(m)}>
            {mode === m && <motion.span layoutId="segBg" className="seg__bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{m === "once" ? "Give Once" : "Monthly"}</span>
          </button>
        ))}
      </div>

      <label className="give__label">I want to support</label>
      <div className="give__causes">
        {donateCauses.map((c) => (
          <button key={c} className={c === cause ? "active" : ""} onClick={() => setCause(c)}>
            {c}
          </button>
        ))}
      </div>

      <label className="give__label">Amount (LKR)</label>
      <div className="give__amounts">
        {amounts.map((a) => (
          <motion.button
            key={a}
            whileTap={{ scale: 0.94 }}
            className={!custom && a === amount ? "active" : ""}
            onClick={(e) => {
              setAmount(a);
              setCustom("");
              burst(e.clientX, e.clientY, 6);
            }}
          >
            {!custom && a === amount && <motion.span layoutId="giveAmt" className="give__amt-bg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span>{lkr(a)}</span>
          </motion.button>
        ))}
      </div>
      <div className="give__custom">
        <span>Rs.</span>
        <input
          inputMode="numeric"
          placeholder="Other amount"
          value={custom}
          onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").slice(0, 7))}
          aria-label="Other amount in rupees"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={String(impact) + mode}
          className="give__impact"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <Glyph name="heart" />
          {impact ? (
            <span>
              {lkr(value)} {mode === "monthly" ? "every month " : ""}can provide <b>{impact}</b>.
            </span>
          ) : (
            <span>Every rupee goes to {cause === donateCauses[0] ? "our most urgent campaign" : cause.toLowerCase()}.</span>
          )}
        </motion.p>
      </AnimatePresence>

      <CtaButton href="#ways" size="lg">
        Donate {value ? lkr(value) : ""}
        {mode === "monthly" ? " / month" : ""}
      </CtaButton>
      <small className="give__note">
        <Glyph name="shield" /> Secure online payments are coming soon — for now, please give by bank transfer below.
      </small>
    </div>
  );
}

function DonateHero() {
  return (
    <section className="dn-hero container">
      <div className="dn-hero__text">
        <Crumbs here="Donations" />
        <Reveal>
          <span className="tag">Donate</span>
          <h1 className="page-title">
            Every Rupee Reaches a <em>Real</em> Person
          </h1>
          <p className="page-lead">
            Your gift travels straight from your hand to a family in need. Choose a cause, pick an amount, and we will send
            you photos of the change you made.
          </p>
        </Reveal>
        <Stagger className="checklist" gap={0.1}>
          {trustPoints.map((t) => (
            <Item className="checklist__item" key={t.title}>
              <span className="checklist__tick">
                <Glyph name="check" />
              </span>
              <div>
                <strong>{t.title}</strong>
                <small>{t.text}</small>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
      <Reveal className="dn-hero__form" x={50} y={0} delay={0.1}>
        <GiveForm />
      </Reveal>
    </section>
  );
}

/* ---------- 2. Where your money goes ---------- */
function Allocation() {
  return (
    <section className="alloc">
      <div className="container alloc__grid">
        <Reveal>
          <span className="tag">Where It Goes</span>
          <h2>
            <Counter value={88} suffix="%" /> Goes Straight <br />
            to the <em>Field</em>
          </h2>
          <p className="section-sub">
            We keep our costs small so your kindness goes further. Our accounts are audited every year and shared openly.
          </p>
        </Reveal>
        <Stagger className="alloc__list" gap={0.15}>
          {allocation.map((a) => (
            <Item className="alloc__row" key={a.label}>
              <div className="alloc__head">
                <strong>{a.label}</strong>
                <span>{a.pct}%</span>
              </div>
              <Bar percent={a.pct} />
              <p>{a.text}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- 3. Campaigns in a grid ---------- */
function CampaignGrid() {
  return (
    <section className="container cgrid">
      <Reveal className="section-top section-top--center">
        <span className="tag">Active Campaigns</span>
        <h2>
          Choose a <em>Cause</em> Close to Your Heart
        </h2>
      </Reveal>
      <Stagger className="cgrid__grid" gap={0.1}>
        {campaigns.map((c) => {
          const pct = Math.round((c.raised / c.goal) * 100);
          return (
            <TiltItem className="cause" key={c.title} max={5}>
              <div className="card-media">
                <Notched shape={pillShape} className="card-notch">
                  <Photo src={c.img} className="cause__img" sizes="(max-width: 760px) 100vw, 320px">
                    <span className="cause__pct">{pct}%</span>
                  </Photo>
                </Notched>
                <span className="card-pill">{c.tag}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <Bar percent={pct} />
              <div className="cause__nums">
                <span>
                  Raised <b>{lkr(c.raised)}</b>
                </span>
                <span>
                  Goal <b>{lkr(c.goal)}</b>
                </span>
              </div>
            </TiltItem>
          );
        })}
      </Stagger>
    </section>
  );
}

/* ---------- 4. Other ways to give — tabs ---------- */
const ways: { key: string; label: string; icon: GlyphName }[] = [
  { key: "bank", label: "Bank Transfer", icon: "bank" },
  { key: "goods", label: "Donate Goods", icon: "gift" },
  { key: "corp", label: "Corporate & CSR", icon: "building" },
];

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="copy"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

function WayPanel({ k }: { k: string }) {
  if (k === "bank")
    return (
      <div className="way way--bank">
        <div>
          <h3>Transfer directly to our account</h3>
          <p>After you transfer, email your name and the amount to {contact.email} and we will send your official receipt.</p>
        </div>
        <dl className="bankcard">
          {[
            ["Account name", bank.name],
            ["Bank", bank.bank],
            ["Branch", bank.branch],
            ["Account no.", bank.account],
            ["SWIFT", bank.swift],
          ].map(([l, v]) => (
            <div key={l}>
              <dt>{l}</dt>
              <dd>
                {v}
                {(l === "Account no." || l === "SWIFT") && <Copy text={v} />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  if (k === "goods")
    return (
      <div className="way">
        <div>
          <h3>Give books, food or clothes</h3>
          <p>We welcome new or gently used items. Please contact us first so we can tell you what is needed right now.</p>
          <CtaButton href="/contact">Arrange a Drop-off</CtaButton>
        </div>
        <ul className="ticks">
          {["School books & stationery", "Dry rations (rice, dhal, flour)", "Children's clothes & shoes", "Unexpired medicine & first-aid kits"].map((t) => (
            <li key={t}>
              <Glyph name="check" /> {t}
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className="way">
      <div>
        <h3>Partner with us as a company</h3>
        <p>Sponsor a school, match your employees&apos; gifts, or bring your team for a volunteer day. We report back with full impact numbers for your CSR records.</p>
        <CtaButton href="/contact">Talk to Our Team</CtaButton>
      </div>
      <ul className="ticks">
        {["Sponsor a full project", "Employee giving & matching", "Team volunteer days", "Impact reports for CSR"].map((t) => (
          <li key={t}>
            <Glyph name="check" /> {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ways() {
  const [tab, setTab] = useState(ways[0].key);
  return (
    <section className="container ways" id="ways">
      <Reveal className="section-top section-top--center">
        <span className="tag">Other Ways to Give</span>
        <h2>
          More Than One Way to <em>Help</em>
        </h2>
      </Reveal>
      <Reveal className="ways__card">
        <div className="ways__tabs" role="tablist">
          {ways.map((w) => (
            <button key={w.key} role="tab" aria-selected={tab === w.key} className={tab === w.key ? "active" : ""} onClick={() => setTab(w.key)}>
              <Glyph name={w.icon} />
              {w.label}
              {tab === w.key && <motion.span layoutId="waysLine" className="ways__line" />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease }}
          >
            <WayPanel k={tab} />
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </section>
  );
}

/* ---------- 5. FAQ accordion ---------- */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container faq">
      <div className="faq__grid">
        <Reveal>
          <span className="tag">Questions</span>
          <h2>
            Good to <em>Know</em>
          </h2>
          <p className="section-sub">Can&apos;t find your answer? Write to us any time.</p>
          <CtaButton href="/contact">Ask a Question</CtaButton>
        </Reveal>
        <Stagger className="faq__list" gap={0.08}>
          {faqs.map((f, i) => (
            <Item className={`qa ${open === i ? "open" : ""}`} key={f.q}>
              <button className="qa__q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                {f.q}
                <motion.span className="qa__icon" animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3, ease }}>
                  <Glyph name="plus" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className="qa__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function DonationsPage() {
  return (
    <main>
      <DonateHero />
      <Allocation />
      <CampaignGrid />
      <Ways />
      <Faq />
    </main>
  );
}
