"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { SITE_CONFIG } from "@/data/portfolio";
import { ArrowRightIcon, MailIcon } from "./Icons";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "3d20207c-6923-4e7a-9a5f-77c012e0e5fe";

export default function Contact(): React.JSX.Element {
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setIsError(false);
    setStatusMessage("Sending message...");

    try {
      const formData = new FormData(form);
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data: { success?: boolean; message?: string } =
        await response.json();

      if (response.ok && data.success) {
        setIsError(false);
        setStatusMessage("Message received. I will respond shortly.");
        form.reset();
      } else {
        setIsError(true);
        setStatusMessage(
          data.message ?? "Submission failed. Please email me directly."
        );
      }
    } catch {
      setIsError(true);
      setStatusMessage(
        "Network error while sending. Please reach out directly via email."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-slate-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            Engineering Inquiries
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-400">
            Available for remote backend &amp; systems engineering contracts and
            full-time technical roles. Send a message below or reach me directly
            via email.
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
            >
              <MailIcon className="h-4 w-4 text-blue-400" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          onSubmit={onSubmit}
          className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name or company"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="message"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Project / Role Details
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Share scope, architecture context, or role details..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-blue-500"
            />
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              aria-label="Submit contact form"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </motion.button>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`text-xs font-medium ${
                  isError ? "text-rose-400" : "text-emerald-400"
                }`}
              >
                {statusMessage}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
