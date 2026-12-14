"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import clsx from "clsx";
import { FaArrowRight } from "react-icons/fa";

interface CardProps {
  image: string;
  cardTitle?: string;
  cardDesc: string;
  text: string;
  urlPath?: string;
  urlCardpath?: string;
  className?: string;
  cardClass?: string;
  btnClassname?: string;
  index?: number;
  accent?: boolean;
}

export const Card: React.FC<CardProps> = ({
  image,
  cardTitle,
  cardDesc,
  text,
  urlCardpath,
  cardClass,
  index = 0,
  accent = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.32, 0.72, 0, 1],
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={clsx(
        "group relative w-full max-w-[560px] rounded-[28px]",
        "bg-[var(--color-surface-raised)] shadow-[var(--shadow-soft)]",
        "hover:shadow-[var(--shadow-float)] transition-shadow duration-500",
        "overflow-hidden border border-[var(--color-ink-100)]",
        cardClass
      )}
    >
      <Link href={urlCardpath ?? "/"} className="block">
        <div className="relative h-[240px] sm:h-[280px] overflow-hidden">
          <img
            src={image}
            alt={cardTitle ?? ""}
            className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div
            className={clsx(
              "absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase backdrop-blur",
              accent
                ? "bg-[var(--color-lime-500)]/90 text-[var(--color-ink-900)]"
                : "bg-white/80 text-[var(--color-brand-600)] border border-white/60"
            )}
          >
            Learn more
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <h4 className="text-[var(--color-ink-900)] text-xl sm:text-2xl font-extrabold tracking-tight">
            {cardTitle}
          </h4>
          <p className="text-[var(--color-ink-500)] text-[15px] leading-relaxed mt-3">
            {cardDesc}
          </p>

          <div className="mt-6 flex items-center justify-between">
            {/* Styled span — outer Link handles navigation, avoids nested <a> */}
            <span className="inline-flex items-center gap-2 bg-[var(--color-lime-500)] group-hover:bg-[var(--color-lime-400)] text-[var(--color-ink-900)] transition-colors px-5 py-2.5 rounded-[12px] text-sm font-bold shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              {text}
              <FaArrowRight className="text-[11px]" />
            </span>
            <span className="text-[var(--color-ink-300)] text-xs font-medium tracking-wide group-hover:text-[var(--color-brand-600)] transition-colors">
              0{index + 1}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
