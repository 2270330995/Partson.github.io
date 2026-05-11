"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { softEase, softTransition } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();
  const t = reduce ? { duration: 0 } : softTransition(0.65);

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface/40 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={t}
        >
          <p className="text-sm font-medium text-accent">Portfolio</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            Partson Yang
          </h1>
          <p className="mt-4 max-w-xl text-lg text-fg sm:text-xl">
            I build thoughtful digital experiences and practical tools.
          </p>
          <p className="mt-3 max-w-2xl text-fg-muted leading-relaxed">
            A CS student exploring software, systems, and product design through
            small but useful projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </div>
      {!reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-10 h-48 w-48 rounded-full bg-accent-soft blur-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...t, delay: 0.08, ease: softEase }}
        />
      ) : null}
    </section>
  );
}
