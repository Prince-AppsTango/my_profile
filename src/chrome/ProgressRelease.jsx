import { memo } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Full-document release completion — Design Bible ProgressRelease. */
export const ProgressRelease = memo(function ProgressRelease() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="release-chrome fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left bg-volt"
      style={{ scaleX }}
    />
  );
});
