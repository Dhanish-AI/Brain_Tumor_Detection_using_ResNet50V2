"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TUMOR_INFO } from "@/lib/constants";

const tumorKeys = ["glioma", "meningioma", "pituitary", "no_tumour"];

export default function TumorTypes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 lg:py-32 bg-slate-50/50 dark:bg-slate-900/30 relative w-full">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">
            Classification
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Types of Brain Tumors
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Our AI model is trained to detect and classify the following tumor types from MRI brain scans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {tumorKeys.map((key, i) => {
            const info = TUMOR_INFO[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: `${info.color}12` }}
                  >
                    {info.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-3" style={{ color: info.color }}>
                      {info.displayName}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
                      {info.description}
                    </p>
                    {info.symptoms.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {info.symptoms.slice(0, 3).map((s, j) => (
                          <span
                            key={j}
                            className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                          >
                            {s.split(",")[0].split("(")[0].trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
