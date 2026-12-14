"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import { toast } from "react-toastify";

const EASE = [0.22, 1, 0.36, 1] as const;

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/* Cards hinge up from their bottom edge, like the stat tiles */
const hinge: Variants = {
  hidden: { opacity: 0, rotateX: -35, y: 50, transformOrigin: "50% 100%" },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transformOrigin: "50% 100%",
    transition: { duration: 1, ease: EASE },
  },
};

const INFO = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Our Address",
    lines: [
      "Futuresphere BIHub, 2nd Floor, Matoris Place,",
      "Chief G U Ake Road, Eliozu,",
      "Port Harcourt 500021",
    ],
  },
  {
    icon: <FaPhoneAlt />,
    title: "Call Us",
    lines: ["+234 805 514 4776", "+234 706 717 3164"],
    href: (l: string) => `tel:${l.replace(/\s/g, "")}`,
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    lines: ["help@futuresphere.com", "support@futuresphere.com"],
    href: (l: string) => `mailto:${l}`,
  },
];

export const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("subject", subject);
      formData.append("message", message);

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzlv9uvQMIWZYyWX5rDsAezg8H1dxfdP0lu7j-BZTLUXft5LuVoFARcQ-fT1P0n6Ek/exec",
        { method: "POST", body: formData },
      );

      const data = await response.json();
      if (data.result === "success") {
        toast.success("Message sent successfully!");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Something went wrong");
      }
    } catch {
      toast.error("Unable to send message");
    } finally {
      setLoading(false);
    }
  };

  const labelClass =
    "mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-ink-500)]";
  const inputClass =
    "w-full rounded-[14px] border border-[var(--color-ink-100)] bg-[var(--color-surface)] px-4 py-3.5 text-[15px] text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-300)] transition focus:border-[var(--color-brand-600)] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[var(--color-lime-500)]/25";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--color-brand-900)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Lime hairline at the top edge */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-lime-500)]" />

      {/* Faded orbit rings: a quiet nod to the sphere above */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] top-1/2 aspect-square w-[90vw] -translate-y-1/2 rounded-full border border-white/[0.06] md:w-[60vw]"
      >
        <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[26%] rounded-full border border-dashed border-[var(--color-lime-500)]/20" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={stack}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-3xl"
        >
          <motion.p
            variants={fade}
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-lime-500)]"
          >
            <span className="h-[2px] w-8 bg-[var(--color-lime-500)]" />
            Get in touch
          </motion.p>

          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {["Let’s build something", "together"].map((line, i) => (
              <span key={line} className="block overflow-hidden py-[0.08em]">
                <motion.span variants={rise} className="relative inline-block">
                  <span
                    className={
                      i === 1 ? "text-[var(--color-lime-500)]" : undefined
                    }
                  >
                    {line}
                  </span>
                  {i === 1 && (
                    <motion.span
                      variants={{
                        hidden: { scaleX: 0 },
                        show: {
                          scaleX: 1,
                          transition: { duration: 0.9, ease: EASE, delay: 0.6 },
                        },
                      }}
                      style={{ originX: 0 }}
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-lime-500)]/70"
                    />
                  )}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            variants={fade}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Have questions about our programs, services, or spaces? We’d love to
            hear from you.
          </motion.p>
        </motion.div>

        <div
          className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-5 lg:gap-10"
          style={{ perspective: 1400 }}
        >
          {/* Form: a solid white card with a raised lime edge */}
          <motion.form
            onSubmit={handleSubmit}
            variants={hinge}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="min-w-0 rounded-[28px] bg-white p-6 sm:p-9 lg:col-span-3"
            style={{
              boxShadow:
                "0 10px 0 -2px var(--color-lime-500), 0 18px 0 -6px color-mix(in srgb, var(--color-lime-500) 45%, var(--color-brand-900)), 0 40px 50px -20px rgba(0,0,0,0.55)",
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="c-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="c-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="c-subject" className={labelClass}>
                Subject
              </label>
              <input
                id="c-subject"
                type="text"
                placeholder="What is this about?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="c-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="c-message"
                placeholder="Tell us a bit about your project..."
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Premium submit button (same treatment as the other CTAs) */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? undefined : { y: -2 }}
              whileTap={loading ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative isolate mt-8 flex w-full items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(180deg,var(--color-brand-600),var(--color-brand-700))] px-9 py-4 text-base font-semibold tracking-wide text-white ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_-6px_rgba(1,107,131,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-shadow duration-300 hover:shadow-[0_16px_36px_-6px_rgba(1,107,131,0.85),inset_0_1px_0_rgba(255,255,255,0.5)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[220px]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
              <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[420%]" />
              <span className="relative z-10 inline-flex items-center gap-2.5">
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending
                  </>
                ) : (
                  <>
                    Send message
                    <FaPaperPlane className="text-xs" />
                  </>
                )}
              </span>
            </motion.button>
          </motion.form>

          {/* Info cards */}
          <motion.div
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.14, delayChildren: 0.2 },
              },
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="flex min-w-0 flex-col gap-5 lg:col-span-2"
          >
            {INFO.map((c) => (
              <motion.div
                key={c.title}
                variants={hinge}
                whileHover={{ y: -4 }}
                className="group flex min-w-0 flex-1 items-start gap-5 rounded-[24px] border border-white/10 bg-[var(--color-brand-700)] p-6"
                style={{
                  boxShadow:
                    "0 6px 0 -1px color-mix(in srgb, var(--color-brand-700) 50%, black), 0 24px 30px -18px rgba(0,0,0,0.6)",
                }}
              >
                {/* Raised lime badge */}
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--color-lime-500)] text-[var(--color-brand-900)] transition-transform duration-300 group-hover:-translate-y-0.5"
                  style={{
                    boxShadow:
                      "0 4px 0 color-mix(in srgb, var(--color-lime-500) 55%, var(--color-brand-900))",
                  }}
                >
                  {c.icon}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold text-white">{c.title}</p>
                  <div className="mt-2 space-y-1">
                    {c.lines.map((l) =>
                      c.href ? (
                        <a
                          key={l}
                          href={c.href(l)}
                          className="block break-words text-[14px] leading-relaxed text-white/75 transition-colors hover:text-[var(--color-lime-500)] [overflow-wrap:anywhere]"
                        >
                          {l}
                        </a>
                      ) : (
                        <p
                          key={l}
                          className="break-words text-[14px] leading-relaxed text-white/75"
                        >
                          {l}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
