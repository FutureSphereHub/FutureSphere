"use client";

import React from "react";
import { motion } from "framer-motion";
import { Faq_card } from "../../FaqCard";
import { SectionHeading } from "../../SectionHeading";

const FAQ_GROUPS = [
  {
    title: "Access & Availability",
    items: [
      {
        q: "What are the hub's standard operating hours?",
        a: "Our standard operating hours are from 9:00 AM to 5:00 PM, Monday through Friday. Access outside these hours is currently unavailable.",
      },
      {
        q: "If I leave during the day, can I return before the day runs out?",
        a: "Yes. Hubers are allowed to leave and return within the same day, provided it is within the hub's operating hours.",
      },
      {
        q: "Is the hub space open overnight or for late-night access?",
        a: "No. At this time, the hub does not offer overnight or late-night access. All activities must take place within regular operating hours.",
      },
      {
        q: "Do you operate on weekends (Saturday and Sunday)?",
        a: "Currently, the hub does not operate on weekends. Our services are available Monday to Friday only.",
      },
    ],
  },
  {
    title: "Technology & Infrastructure",
    items: [
      {
        q: "How reliable and stable is the internet connection?",
        a: "The hub provides a high-speed and stable internet connection designed to support remote work, meetings, and digital collaboration.",
      },
      {
        q: "How is the electricity supply managed?",
        a: "We maintain a reliable power supply through a combination of public electricity and backup power solutions to ensure minimal disruption.",
      },
    ],
  },
  {
    title: "Community & Networking",
    items: [
      {
        q: "Can I network and socialize with other hub members?",
        a: "Yes. The hub encourages collaboration, networking, and social interaction through shared spaces, events, and community activities.",
      },
    ],
  },
];

export const Faq: React.FC = () => {
  return (
    <section className="relative bg-[var(--color-surface)] py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Answers to your{" "}
              <span className="text-gradient-brand">space questions</span>
            </>
          }
          subtitle="Everything you need to know before you arrive."
        />

        <div className="mt-14 space-y-6 lg:space-y-8">
          {FAQ_GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: gi * 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="rounded-[28px] bg-[var(--color-surface-raised)] border border-[var(--color-ink-100)] p-6 sm:p-8 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-8 rounded-[10px] grid place-items-center bg-[var(--color-lime-100)] text-[var(--color-brand-600)] font-bold text-sm">
                  {gi + 1}
                </span>
                <h3 className="text-lg font-extrabold text-[var(--color-ink-900)] tracking-tight">
                  {group.title}
                </h3>
              </div>

              <div className="space-y-3">
                {group.items.map((item, i) => (
                  <Faq_card
                    key={i}
                    faq_headText={item.q}
                    faq_content_text={item.a}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
