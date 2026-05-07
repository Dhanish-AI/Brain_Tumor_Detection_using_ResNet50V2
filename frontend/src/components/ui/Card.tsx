"use client";

import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "glass" | "gradient";
  hover?: boolean;
}

const cardVariants = {
  default:
    "bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800",
  glass:
    "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-100 dark:border-slate-800",
  gradient:
    "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-100 dark:border-blue-900/50",
};

export default function Card({
  children,
  className = "",
  variant = "default",
  hover = false,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`
        rounded-2xl p-6 shadow-sm
        ${cardVariants[variant]}
        ${hover ? "cursor-pointer transition-shadow hover:shadow-md" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
