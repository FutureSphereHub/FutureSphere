"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaArrowRight } from "react-icons/fa";
import { SectionHeading } from "../../SectionHeading";

const BOOK_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSezo2JPLJcRgoGYYB0SEhKmP8SZMWGUG_MwhpkcpG2cdjrU4Q/viewform";

const CATEGORIES = [
  {
    image: "/images/hotdesk.webp",
    title: "Hotdesk · Co-working",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦5,000 / day — ₦55,000 / month",
    popular: false,
  },
  {
    image: "/images/dedicatedDesk.webp",
    title: "Dedicated Desk",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦7,000 / day — ₦65,000 / month",
    popular: true,
  },
  {
    image: "/images/officeOf2.jpg",
    title: "Private Room · 2 Person",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦75,000 / month",
    popular: false,
  },
  {
    image: "/images/office-4.webp",
    title: "Private Room · 4 Person",
    desc: ["Desk and chair", "Free WiFi", "Steady power", "Security"],
    price: "₦140,000 / month",
    popular: false,
  },
  {
    image: "/images/trainingRoom.webp",
    title: "Training Room",
    desc: ["Projector screen", "Free WiFi", "Steady power", "Security"],
    price: "₦15,000 / hour",
    popular: false,
  },
  {
    image: "/images/conferenceRoom.webp",
    title: "Conference Room",
    desc: ["Projector screen", "Free WiFi", "Steady power", "Security"],
    price: "₦10,000 / hour",
    popular: false,
  },
];

export const SpaceCategory: React.FC = () => {
  return (
    <section
      id="spaces"
      className="relative bg-[var(--color-surface)] py-20 lg:py-28 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Space Categories"
          title={
            <>
              Pick the space that{" "}
              <span className="text-gradient-brand">fits your work</span>
            </>
          }
          subtitle="From a single desk to a private office — every space comes fully equipped."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative rounded-[28px] bg-[var(--color-surface-raised)] border border-[var(--color-ink-100)] overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-float)] transition-shadow duration-500 flex flex-col"
            >
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                {cat.popular && (
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[var(--color-lime-500)] text-[var(--color-ink-900)] text-[10px] font-bold tracking-wider uppercase shadow-[var(--shadow-soft)]">
                    Most popular
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h4 className="text-lg font-extrabold text-[var(--color-ink-900)] tracking-tight">
                  {cat.title}
                </h4>

                <ul className="mt-4 space-y-2 flex-1">
                  {cat.desc.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2.5 text-[14px] text-[var(--color-ink-500)]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[var(--color-lime-100)] text-[var(--color-brand-600)] grid place-items-center shrink-0">
                        <FaCheck className="text-[9px]" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-5 border-t border-[var(--color-ink-100)]">
                  <p className="text-[13px] uppercase tracking-wider text-[var(--color-ink-300)] font-semibold">
                    Pricing
                  </p>
                  <p className="mt-1 text-base font-extrabold text-[var(--color-brand-600)]">
                    {cat.price}
                  </p>
                </div>

                <a
                  href={BOOK_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full bg-[var(--color-lime-500)] hover:bg-[var(--color-lime-400)] text-[var(--color-ink-900)] px-5 py-3 rounded-[14px] text-sm font-bold transition-colors"
                >
                  Book Now <FaArrowRight className="text-[11px]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
