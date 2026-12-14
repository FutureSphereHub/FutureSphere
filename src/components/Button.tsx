"use client";

import React from "react";
import clsx from "clsx";
import { motion, type HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  text: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  iconRight?: React.ReactNode;
  iconLeft?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClass: Record<Variant, string> = {
  primary:
    "bg-[var(--color-lime-500)] text-[var(--color-ink-900)] " +
    "hover:bg-[var(--color-lime-400)] hover:shadow-[var(--shadow-glow-lime)]",
  secondary:
    "bg-[var(--color-brand-600)] text-white hover:bg-[var(--color-brand-700)] " +
    "hover:shadow-[var(--shadow-raised)]",
  outline:
    "bg-transparent text-[var(--color-brand-600)] " +
    "border-[1.5px] border-[var(--color-brand-600)] " +
    "hover:bg-[var(--color-brand-600)] hover:text-white",
  ghost:
    "bg-transparent text-[var(--color-ink-700)] hover:bg-[var(--color-ink-100)]",
};

const sizeClass: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-[10px]",
  md: "px-6 py-3 text-[15px] rounded-[14px]",
  lg: "px-8 py-4 text-base rounded-[16px]",
};

export const Button: React.FC<ButtonProps> = ({
  text,
  variant = "primary",
  size = "md",
  className,
  iconRight,
  iconLeft,
  fullWidth,
  ...rest
}) => {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 font-semibold",
        "transition-colors duration-300 focus-ring select-none",
        "cursor-pointer",
        variantClass[variant],
        sizeClass[size],
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {iconLeft}
      {text}
      {iconRight}
    </motion.button>
  );
};
