"use client";

import React from "react";
import { motion } from "motion/react";
import { HERO_COPY, SITE_CONFIG } from "@/data/portfolio";
import { ArrowRightIcon, GitHubIcon, TerminalIcon } from "./Icons";

export default function Header(): React.JSX.Element {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 -z-20 opacity-70" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16)_0%,rgba(2,6,23,0.92)_55%,rgba(2,6,23,1)_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-4xl text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-slate-900/90 px-3.5 py-1.5 text-xs font-medium text-blue-300 shadow-sm backdrop-blur-md sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{SITE_CONFIG.badge}</span>
        </div>

        <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {HERO_COPY.headlinePrefix}
          <span className="mt-2 block bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            {HERO_COPY.headlineAccent}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {HERO_COPY.summary}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <span>Explore System Architecture</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Review Production Repositories</span>
          </a>

          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <span>Inspect Technical Resume</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-slate-300">
            <span className="inline-flex items-center gap-1.5 text-blue-400">
              <TerminalIcon className="h-3.5 w-3.5" />
              <span>stack://</span>
            </span>
            {HERO_COPY.coreStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
