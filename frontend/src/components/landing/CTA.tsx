"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const router = useRouter();

  return (
    <section ref={ref} className="py-24 sm:py-32 relative overflow-hidden w-full flex flex-col items-center bg-slate-800/80 dark:bg-slate-900/90">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900/90 dark:from-slate-900 dark:to-slate-950 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
          Ready to Analyze Your First MRI Scan?
        </h2>
        <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed">
          Create your free account and start detecting brain tumors in seconds. Our AI-powered system provides instant, accurate results.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            size="lg"
            variant="secondary"
            className="px-8 w-full sm:w-auto"
            onClick={() => router.push("/register")}
          >
            Create Free Account <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-slate-600 text-slate-300 hover:bg-slate-700/50 px-8 w-full sm:w-auto"
            onClick={() => router.push("/login")}
          >
            Sign In
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
