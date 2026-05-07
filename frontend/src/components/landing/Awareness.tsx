"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, Users, Clock, Shield, Brain, Scan, Zap } from "lucide-react";

const stats = [
  { icon: Activity, value: "700K+", label: "Brain tumors diagnosed yearly worldwide", color: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400" },
  { icon: Users, value: "85%", label: "Survival rate with early detection", color: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { icon: Clock, value: "<30s", label: "Analysis time per MRI scan", color: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
  { icon: Shield, value: "95%+", label: "Model accuracy on test data", color: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400" },
];

const features = [
  {
    icon: Brain,
    title: "AI-Powered Detection",
    description: "Advanced deep learning models trained on thousands of MRI scans for precise tumor identification.",
    color: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Scan,
    title: "Multi-Class Analysis",
    description: "Classifies images into Glioma, Meningioma, Pituitary Tumor, or Normal with high confidence.",
    color: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get comprehensive analysis results within seconds, supporting faster clinical decision-making.",
    color: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
];

export default function Awareness() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="awareness" ref={ref} className="py-20 sm:py-28 lg:py-32 bg-white dark:bg-slate-950 relative w-full">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">
            Why Early Detection Matters
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Everything you need for professional tumor detection.
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Brain tumors can be life-threatening, but early diagnosis significantly improves treatment outcomes and survival rates.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-24">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                className="p-8 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
