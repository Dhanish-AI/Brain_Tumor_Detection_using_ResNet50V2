"use client";

import { useState } from "react";
import axios from "axios";
import { PredictionResult } from "@/types";
import toast from "react-hot-toast";

/**
 * Custom hook for handling image prediction flow.
 */
export function usePrediction() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const predict = async (file: File) => {
    setIsLoading(true);
    setResult(null);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post("/api/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult(response.data);
      toast.success("Analysis complete!");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || "Failed to analyze image");
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setUploadedImage(null);
    setIsLoading(false);
  };

  return { result, isLoading, uploadedImage, predict, reset };
}
