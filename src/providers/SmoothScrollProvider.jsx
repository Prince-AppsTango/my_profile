import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenisInstance } from "../lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll via Lenis. GSAP ScrollTrigger stays in sync.
 * Disabled when prefers-reduced-motion is set.
 */
export function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLenisInstance(null);
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.85,
    });

    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return children;
}
