"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Save } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { PredictionResult as PredictionResultType } from "@/types";
import { TUMOR_INFO } from "@/lib/constants";

interface Props {
  result: PredictionResultType;
  imageData: string | null;
  onSave: (data: { imageData: string; prediction: string; confidence: number; allPredictions: { class: string; confidence: number }[] }) => void;
  isSaving?: boolean;
}

export default function PredictionResult({ result, imageData, onSave, isSaving }: Props) {
  const info = TUMOR_INFO[result.prediction];
  const isTumor = result.prediction !== "no_tumour";

  const handleSave = () => {
    if (!imageData) return;
    onSave({ imageData, prediction: result.prediction, confidence: result.confidence, allPredictions: result.all_predictions });
  };

  const sections = isTumor
    ? [
        { key: "overview", title: "Overview", content: info.description },
        { key: "causes", title: "Causes", items: info.causes },
        { key: "symptoms", title: "Symptoms", items: info.symptoms },
        { key: "treatment", title: "Treatment Options", items: info.treatment },
        { key: "cure", title: "Prognosis & Cure", content: info.cure },
      ]
    : [];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
      {/* Main Result Card */}
      <Card variant="default" className="p-6 sm:p-8">
        <div className="space-y-8">
          {/* Result Header */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${info?.color}15` }}
              >
                {info?.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                  Detection Result
                </p>
                <h3 className="text-lg sm:text-xl font-bold truncate" style={{ color: info?.color }}>
                  {info?.displayName}
                </h3>
              </div>
            </div>
            {isTumor ? (
              <AlertTriangle className="text-amber-500" size={20} />
            ) : (
              <CheckCircle className="text-emerald-500" size={20} />
            )}
          </div>

          {/* Confidence */}
          <div className="pt-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Confidence
              </span>
              <span className="text-2xl font-bold" style={{ color: info?.color }}>
                {result.confidence.toFixed(1)}%
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.confidence}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full"
                style={{ backgroundColor: info?.color }}
              />
            </div>
          </div>

          {/* All Predictions */}
          <div className="pt-2">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">
              All Classifications
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.all_predictions.map((pred, i) => {
                const predInfo = TUMOR_INFO[pred.class];
                return (
                  <div
                    key={pred.class}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm ${
                      pred.class === result.prediction
                        ? "bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30"
                        : "bg-slate-50 dark:bg-slate-800/50"
                    }`}
                  >
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      {predInfo?.displayName || pred.class}
                    </span>
                    <span className="font-bold" style={{ color: predInfo?.color }}>
                      {pred.confidence.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <Button onClick={handleSave} variant="secondary" size="md" isLoading={isSaving} className="w-full">
              <Save size={16} className="mr-2" /> Save to History
            </Button>
          </div>
        </div>
      </Card>

      {/* Detailed Info Cards */}
      {isTumor && (
        <div className="space-y-5 pt-2">
          <div className="h-px bg-slate-200 dark:bg-slate-800" />
          {sections.map((section, index) => (
            <Card key={section.key} variant="default" className="p-6 sm:p-8">
              <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-5">
                {section.title}
              </h4>
              <div>
                {section.content && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {section.content}
                  </p>
                )}
                {section.items && (
                  <ul className="space-y-3.5">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: info.color }}
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Normal - Show info */}
      {!isTumor && (
        <div className="space-y-5 pt-4">
          <div className="h-px bg-slate-200 dark:bg-slate-800" />
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white pt-2">
            Know the Signs — Brain Tumor Symptoms
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            While no tumor was detected, be aware of common brain tumor symptoms. Consult a doctor if you experience any of these:
          </p>
          {Object.entries(TUMOR_INFO)
            .filter(([key]) => key !== "no_tumour")
            .map(([key, ti]) => (
              <Card key={key} variant="default" className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{ti.icon}</span>
                  <h5 className="text-sm font-bold" style={{ color: ti.color }}>
                    {ti.displayName}
                  </h5>
                </div>
                <ul className="space-y-2.5">
                  {ti.symptoms.slice(0, 4).map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: ti.color }} />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
        </div>
      )}
    </motion.div>
  );
}
