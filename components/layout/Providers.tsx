"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Lenis from "lenis";
import { Aurora } from "./Aurora";
import { AnimatePresence, motion, useScroll, useSpring, MotionConfig } from "motion/react";


const LoadedContext = createContext(false);
export const useLoaded = () => useContext(LoadedContext);

/* Pause / resume smooth scrolling (e.g. while a lightbox is open). */
const LenisContext = createContext<{ current: Lenis | null }>({ current: null });
export const useScrollLock = () => {
  const lenis = useContext(LenisContext);
  return useCallback(
    (locked: boolean) => {
      if (locked) lenis.current?.stop();
      else lenis.current?.start();
      document.documentElement.style.overflow = locked ? "hidden" : "";
    },
    [lenis]
  );
};

export function Providers({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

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
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: jump to the top straight away (no smooth scroll back up)
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenisRef}>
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
                <Image src="/logo.png" alt="" width={158} height={100} preload className="loader__logo" />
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
      </LenisContext.Provider>
    </MotionConfig>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}
