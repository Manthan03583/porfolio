"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import {
  ArrowRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  GitHubIcon,
  ServerIcon,
} from "./Icons";

export default function Work(): React.JSX.Element {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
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
            Production Systems &amp; Architecture
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered Backend Case Studies
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Asynchronous relational infrastructure and process-isolated AI
            document pipelines built with clean schemas, containerization, and
            automated test coverage.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-blue-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-blue-300">
                    <ServerIcon className="h-3.5 w-3.5" />
                    <span>{project.category}</span>
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                  {project.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.architecture}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View GitHub repository for ${project.title}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live deployment for ${project.title}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                      <span>{project.liveLabel ?? "Live"}</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 transition-colors hover:text-white"
                >
                  <span>Architecture</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close architecture modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-slate-300 transition-colors hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
              {selectedProject.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 pr-8 text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {selectedProject.architecture}
            </p>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Engineering Decisions
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View GitHub Source</span>
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <ExternalLinkIcon className="h-4 w-4" />
                  <span>{selectedProject.liveLabel ?? "Open Live Endpoint"}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
