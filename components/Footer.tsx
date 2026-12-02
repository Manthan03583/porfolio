import React from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MailIcon } from "./Icons";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-slate-800/80 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <p className="text-sm font-semibold text-white">
            {SITE_CONFIG.name}{" "}
            <span className="font-normal text-slate-400">
              · {SITE_CONFIG.role}
            </span>
          </p>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <li>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              <span>Email</span>
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={SITE_CONFIG.github}
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={SITE_CONFIG.linkedin}
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={SITE_CONFIG.resumePath}
              className="transition-colors hover:text-white"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
