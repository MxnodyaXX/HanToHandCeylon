"use client";

import { motion } from "motion/react";
import { ease } from "@/components/ui/motion";

/* Re-mounts on every page change: each new page settles in with a soft fade and blur. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </motion.div>
  );
}
