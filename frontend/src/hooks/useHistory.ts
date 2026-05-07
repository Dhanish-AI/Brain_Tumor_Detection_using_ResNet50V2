"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { AnalysisRecord } from "@/types";
import toast from "react-hot-toast";

/**
 * Custom hook for managing analysis history CRUD operations.
 */
export function useHistory() {
  const [records, setRecords] = useState<AnalysisRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHistory = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get("/api/history");
      setRecords(response.data.data || []);
    } catch {
      toast.error("Failed to load analysis history");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const saveAnalysis = async (data: {
    imageData: string;
    prediction: string;
    confidence: number;
    allPredictions: { class: string; confidence: number }[];
    customName?: string;
  }) => {
    try {
      const response = await axios.post("/api/history", data);
      setRecords((prev) => [response.data.data, ...prev]);
      toast.success("Analysis saved to history");
      return response.data.data;
    } catch {
      toast.error("Failed to save analysis");
    }
  };

  const renameAnalysis = async (id: string, customName: string) => {
    try {
      await axios.patch("/api/history", { id, customName });
      setRecords((prev) =>
        prev.map((r) => (r._id === id ? { ...r, customName } : r))
      );
      toast.success("Analysis renamed");
    } catch {
      toast.error("Failed to rename analysis");
    }
  };

  const deleteAnalysis = async (id: string) => {
    try {
      await axios.delete(`/api/history?id=${id}`);
      setRecords((prev) => prev.filter((r) => r._id !== id));
      toast.success("Analysis deleted");
    } catch {
      toast.error("Failed to delete analysis");
    }
  };

  return {
    records,
    isLoading,
    fetchHistory,
    saveAnalysis,
    renameAnalysis,
    deleteAnalysis,
  };
}
