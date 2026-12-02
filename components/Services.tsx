"use client";

import React from "react";
import { motion } from "motion/react";
import { ABOUT_COPY } from "@/data/portfolio";

export default function Services(): React.JSX.Element {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-slate-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Systems Engineering Scope
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_COPY.credentials.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <p className="font-mono text-xs text-blue-400">{group.label}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
