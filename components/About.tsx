"use client";

import React from "react";
import { motion } from "motion/react";
import { ABOUT_COPY } from "@/data/portfolio";
import { CheckCircleIcon } from "./Icons";

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-slate-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            {ABOUT_COPY.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {ABOUT_COPY.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {ABOUT_COPY.paragraph}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {ABOUT_COPY.credentials.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-slate-700"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                {group.label}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
