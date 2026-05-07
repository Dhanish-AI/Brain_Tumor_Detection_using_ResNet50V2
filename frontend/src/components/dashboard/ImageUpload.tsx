"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, ImagePlus, X, FileImage } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/constants";
import toast from "react-hot-toast";

interface ImageUploadProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
  preview: string | null;
  onReset: () => void;
}

export default function ImageUpload({
  onUpload,
  isLoading,
  preview,
  onReset,
}: ImageUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        toast.error("File is too large. Maximum size is 10MB.");
        return;
      }

      onUpload(file);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_IMAGE_TYPES,
    maxFiles: 1,
    disabled: isLoading,
  });

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="relative aspect-square max-h-[400px] w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900">
              <Image
                src={preview}
                alt="MRI Scan Preview"
                fill
                className="object-contain p-6"
              />
            </div>
            {!isLoading && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onReset();
                }}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
              >
                <X size={18} />
              </button>
            )}
            <div className="px-5 py-4 bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              <FileImage size={16} />
              <span>MRI scan uploaded — ready for analysis</span>
            </div>
          </motion.div>
        ) : (
          <div
            key="upload"
            {...getRootProps()}
            className={`
              relative rounded-2xl border-2 border-dashed p-8 sm:p-14
              transition-all duration-200 cursor-pointer
              flex flex-col items-center justify-center gap-6
              min-h-[320px] sm:min-h-[380px]
              ${
                isDragActive
                  ? "border-blue-400 bg-blue-50/50 dark:bg-blue-500/5"
                  : "border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/50 bg-white dark:bg-slate-900"
              }
            `}
          >
            <input {...getInputProps()} />

            <motion.div
              animate={
                isDragActive
                  ? { scale: 1.1, y: -5 }
                  : { scale: 1, y: 0 }
              }
              transition={{ type: "spring", stiffness: 300 }}
              className={`
                w-16 h-16 rounded-2xl flex items-center justify-center
                ${
                  isDragActive
                    ? "bg-blue-100 dark:bg-blue-500/20 text-blue-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
                }
              `}
            >
              {isDragActive ? (
                <ImagePlus size={32} />
              ) : (
                <Upload size={32} />
              )}
            </motion.div>

            <div className="text-center space-y-2">
              <p className="text-base font-semibold text-slate-800 dark:text-white">
                {isDragActive
                  ? "Drop your MRI scan here"
                  : "Upload MRI Scan"}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Drag & drop your brain MRI image, or{" "}
                <span className="text-blue-600 dark:text-blue-400 font-medium">browse files</span>
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Supports JPG, PNG, WebP • Max 10MB
              </p>
            </div>

            <Button variant="outline" size="sm" className="mt-3">
              <Upload size={16} className="mr-2" />
              Select Image
            </Button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
