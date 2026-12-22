"use client";

import React from "react";
import { SectionHeading } from "../SectionHeading";

const LOGOS = [
  "/images/ss-logo.webp",
  "/images/giz-logo.webp",
  "/images/dtc-logo.webp",
  "/images/ssean-logo.webp",
  "/images/nitda.svg",
];

export default function Partners() {
  const loop = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section className="relative py-20 lg:py-24 bg-[var(--color-surface)] border-y border-[var(--color-ink-100)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Our Partners"
          title={
            <>
              Trusted by{" "}
              <span className="text-gradient-brand">great teams</span>
            </>
          }
          subtitle="We collaborate with leading organizations to deliver world-class programs and impact."
        />

        <div className="mt-14 relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[var(--color-surface)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[var(--color-surface)] to-transparent" />

          <div className="overflow-hidden">
            <div className="marquee-track flex items-center gap-6 w-max">
              {loop.map((logo, i) => (
                <div
                  key={i}
                  className="shrink-0 w-[160px] h-[110px] grid place-items-center bg-white rounded-[20px] border border-[var(--color-ink-100)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-raised)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <img
                    src={logo}
                    alt={`Partner ${(i % LOGOS.length) + 1}`}
                    className="max-h-16 max-w-[110px] object-contain opacity-80 hover:opacity-100 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
