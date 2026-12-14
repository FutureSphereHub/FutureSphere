"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import { Button } from "../Button";
import { Carousel } from "../Carousel";

const SLIDES = [
  {
    img: "/images/heroSlide1.webp",
    span: "Build Skills.",
    title: "Gain the edge to thrive.",
    description:
      "FutureSphere Business & Innovation Hub helps individuals, startups, and MSMEs secure the expertise necessary to lead in today's digital economy.",
  },
  {
    img: "/images/heroSlide2.webp",
    span: "Go Digital.",
    title: "Turbocharge your business for scale.",
    description:
      "FutureSphere Business & Innovation Hub empowers individuals, startups, and MSMEs with the skills and support to adapt and compete in the modern digital marketplace.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.12,
      duration: 0.8,
      ease: [0.32, 0.72, 0, 1] as const,
    },
  }),
};

const HeroSlide: React.FC<{ slide: (typeof SLIDES)[number] }> = ({ slide }) => {
  return (
    <section
      aria-label={slide.title}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${slide.img})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#00181d]/90 via-[#012b34]/50 to-[#00181d]/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(136,202,78,0.12),transparent_45%)]" />

      {/* Content container: Added pt-32 to clear the navbar on mobile, flex-end on larger screens */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-center lg:justify-end pt-32 pb-24 lg:pb-32">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full glass-dark text-white/90 text-xs font-medium tracking-wide uppercase"
          >
            {/* <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-lime-500)] animate-pulse" /> */}
            FutureSphere · Business &amp; Innovation Hub
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-white font-black tracking-tight text-[44px] leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient-lime">{slide.span}</span>{" "}
            {slide.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            {slide.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button
              text="Get Started"
              variant="primary"
              size="lg"
              iconRight={<FaArrowRight className="text-sm" />}
              onClick={() =>
                document
                  .getElementById("join")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />
            <Button
              text="Explore Programs"
              variant="ghost"
              size="lg"
              iconLeft={
                <span className="w-8 h-8 grid place-items-center rounded-full bg-white/15 backdrop-blur">
                  <FaPlay className="text-[10px] text-white" />
                </span>
              }
              className="!text-white hover:!bg-white/10"
              onClick={() =>
                document
                  .getElementById("choose-path")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 text-[10px] tracking-[0.2em] uppercase"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-6 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default function HeroSection() {
  return (
    <Carousel autoPlay interval={5500} showArrows={false} showDots>
      {SLIDES.map((slide, i) => (
        <HeroSlide key={i} slide={slide} />
      ))}
    </Carousel>
  );
}
