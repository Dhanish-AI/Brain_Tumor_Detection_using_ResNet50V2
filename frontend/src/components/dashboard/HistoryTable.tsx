"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Eye, Edit3, Calendar, Brain, X, Check } from "lucide-react";
import Image from "next/image";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { AnalysisRecord } from "@/types";
import { TUMOR_INFO } from "@/lib/constants";

interface Props {
  records: AnalysisRecord[];
  isLoading: boolean;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export default function HistoryTable({ records, isLoading, onRename, onDelete }: Props) {
  const [viewRecord, setViewRecord] = useState<AnalysisRecord | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const startEdit = (record: AnalysisRecord) => {
    setEditingId(record._id);
    setEditName(record.customName);
  };

  const saveEdit = (id: string) => {
    if (editName.trim()) {
      onRename(id, editName.trim());
    }
    setEditingId(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" text="Loading history..." />
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <Brain size={40} className="text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">No analyses yet</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">Upload an MRI scan on the Analyze page to get started with brain tumor detection.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {records.map((record, i) => {
          const info = TUMOR_INFO[record.prediction];
          return (
            <motion.div key={record._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card variant="default" hover className="p-0 overflow-hidden">
                {/* Image Thumbnail */}
                <div className="relative h-40 bg-black/20">
                  <Image src={record.imageData} alt="MRI Scan" fill className="object-contain p-2" />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold text-white" style={{ backgroundColor: info?.color }}>
                    {record.confidence.toFixed(1)}%
                  </div>
                </div>

                {/* Info */}
                <div className="p-4 space-y-3">
                  {/* Name (editable) */}
                  {editingId === record._id ? (
                    <div className="flex items-center gap-2">
                      <input value={editName} onChange={(e) => setEditName(e.target.value)} className="flex-1 px-2 py-1 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500" autoFocus onKeyDown={(e) => e.key === "Enter" && saveEdit(record._id)} />
                      <button onClick={() => saveEdit(record._id)} className="text-emerald-500 hover:text-emerald-400"><Check size={16} /></button>
                      <button onClick={() => setEditingId(null)} className="text-slate-400 hover:text-slate-300"><X size={16} /></button>
                    </div>
                  ) : (
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white truncate">{record.customName}</h4>
                  )}

                  {/* Prediction */}
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{info?.icon}</span>
                    <span className="text-sm font-medium" style={{ color: info?.color }}>{info?.displayName}</span>
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar size={12} />
                    {new Date(record.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <Button size="sm" variant="ghost" onClick={() => setViewRecord(record)}><Eye size={14} className="mr-1" /> View</Button>
                    <Button size="sm" variant="ghost" onClick={() => startEdit(record)}><Edit3 size={14} className="mr-1" /> Rename</Button>
                    <Button size="sm" variant="ghost" onClick={() => onDelete(record._id)} className="text-red-500 hover:text-red-400"><Trash2 size={14} className="mr-1" /> Delete</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* View Modal */}
      <Modal isOpen={!!viewRecord} onClose={() => setViewRecord(null)} title={viewRecord?.customName || "Analysis Details"}>
        {viewRecord && (
          <div className="space-y-4">
            <div className="relative h-48 rounded-xl overflow-hidden bg-black/20">
              <Image src={viewRecord.imageData} alt="MRI" fill className="object-contain p-2" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{TUMOR_INFO[viewRecord.prediction]?.icon}</span>
                <span className="font-semibold" style={{ color: TUMOR_INFO[viewRecord.prediction]?.color }}>{TUMOR_INFO[viewRecord.prediction]?.displayName}</span>
              </div>
              <span className="text-lg font-bold" style={{ color: TUMOR_INFO[viewRecord.prediction]?.color }}>{viewRecord.confidence.toFixed(1)}%</span>
            </div>
            <div className="space-y-1.5">
              {viewRecord.allPredictions?.map((p) => (
                <div key={p.class} className="flex justify-between text-sm px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-300">{TUMOR_INFO[p.class]?.displayName}</span>
                  <span className="font-medium" style={{ color: TUMOR_INFO[p.class]?.color }}>{p.confidence.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
