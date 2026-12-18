"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Lenis from "lenis";
import { Aurora } from "./Aurora";
import { AnimatePresence, motion, useScroll, useSpring, MotionConfig } from "motion/react";


const LoadedContext = createContext(false);
export const useLoaded = () => useContext(LoadedContext);

export function Providers({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  // Loader: wait for the page (min 900ms so the animation is seen, max 2.5s)
  useEffect(() => {
    const t0 = performance.now();
    const done = () => setTimeout(() => setLoaded(true), Math.max(0, 900 - (performance.now() - t0)));
    if (document.readyState === "complete") done();
    else addEventListener("load", done, { once: true });
    const fallback = setTimeout(() => setLoaded(true), 2500);
    return () => clearTimeout(fallback);
  }, []);

  // Buttery smooth scrolling (also handles #anchor links)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 }, lerp: 0.09 });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadedContext.Provider value={loaded}>
        <AnimatePresence>
          {!loaded && (
            <motion.div
              className="loader"
              key="loader"
              exit={{ opacity: 0, transition: { duration: 0.6 } }}
              aria-hidden="true"
            >
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                <Image src="/logo.png" alt="" width={158} height={100} priority className="loader__logo" />
              </motion.div>
              <div className="loader__oranges">
                <i /> <i /> <i />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <ScrollProgress />
        <div className="glows" aria-hidden="true">
          <Aurora />
        </div>
        {children}
      </LoadedContext.Provider>
    </MotionConfig>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}
