"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import clsx from "clsx";

interface FaqCardProps {
  faq_headText: string;
  faq_content_text: string;
}

export const Faq_card: React.FC<FaqCardProps> = ({
  faq_headText,
  faq_content_text,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      className={clsx(
        "rounded-[20px] border transition-all duration-300 overflow-hidden",
        open
          ? "bg-[var(--color-lime-100)] border-[var(--color-lime-300)] shadow-[var(--shadow-soft)]"
          : "bg-white border-[var(--color-ink-100)] hover:border-[var(--color-lime-300)]"
      )}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-5 cursor-pointer"
      >
        <h4
          className={clsx(
            "text-[15px] sm:text-base font-semibold transition-colors",
            open
              ? "text-[var(--color-brand-700)]"
              : "text-[var(--color-ink-700)]"
          )}
        >
          {faq_headText}
        </h4>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className={clsx(
            "shrink-0 w-8 h-8 grid place-items-center rounded-full transition-colors",
            open
              ? "bg-[var(--color-brand-600)] text-white"
              : "bg-[var(--color-surface)] text-[var(--color-ink-500)]"
          )}
        >
          <FaPlus size={12} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 sm:px-6 pb-5 text-[14px] leading-relaxed text-[var(--color-ink-500)]">
              {faq_content_text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
