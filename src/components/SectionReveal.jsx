"use client";

import { motion, useReducedMotion } from "framer-motion";
import { softTransition } from "@/lib/motion";

export function SectionReveal({ children, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={reduce ? { duration: 0 } : softTransition(0.62)}
    >
      {children}
    </motion.div>
  );
}
