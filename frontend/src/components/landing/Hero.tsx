"use client";

import { motion } from "framer-motion";
import { Brain, ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-slate-950">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 pointer-events-none" />

      <header className="absolute top-0 left-0 w-full z-50 px-6 sm:px-8 lg:px-12 py-5 sm:py-6 flex justify-between items-center">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => router.push("/")}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
            <Brain size={16} className="text-white sm:w-[18px] sm:h-[18px]" />
          </div>
          <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">NeuroScan</span>
        </div>
        <nav className="flex items-center gap-3 sm:gap-6">
          <Link
            href="/about"
            className="hidden md:block text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            About
          </Link>
          <Link
            href="/login"
            className="hidden sm:block text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Button size="sm" onClick={() => router.push("/register")} className="px-4 sm:px-5 text-sm">
            Get Started <ArrowRight size={14} className="ml-2 hidden sm:block" />
          </Button>
        </nav>
      </header>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center justify-center px-6 sm:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 text-sm font-medium mb-10"
        >
          <Sparkles size={16} />
          <span>AI-Powered Medical Imaging</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-slate-900 dark:text-white"
        >
          Brain Tumor{" "}
          <span className="text-blue-600 dark:text-blue-400">Detection System</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Advanced deep learning model analyzes brain MRI scans in seconds, detecting gliomas, meningiomas, and pituitary tumors with high accuracy.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <Button size="lg" className="px-8 w-full sm:w-auto" onClick={() => router.push("/register")}>
            Get Started <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="px-8 w-full sm:w-auto" onClick={() => router.push("/about")}>
            Learn More
          </Button>
        </motion.div>

        {/* Brain Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 200, damping: 15 }}
          className="mt-20 cursor-pointer"
          onClick={() => router.push("/login")}
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-blue-600/90 flex items-center justify-center shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 transition-shadow">
            <Brain size={48} className="text-white" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
