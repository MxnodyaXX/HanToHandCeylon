"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ease } from "./motion";

/* "Home / Page" trail shown at the top of each inner page. */
export function Crumbs({ here, light }: { here: string; light?: boolean }) {
  return (
    <motion.nav
      aria-label="Breadcrumb"
      className={`crumbs ${light ? "crumbs--light" : ""}`}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      <Link href="/">Home</Link>
      <span className="crumbs__sep" />
      <span aria-current="page">{here}</span>
    </motion.nav>
  );
}
