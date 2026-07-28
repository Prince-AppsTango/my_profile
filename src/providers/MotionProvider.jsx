import { MotionConfig } from "framer-motion";

/** Framer Motion reserved for UI interactions only. */
export function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
