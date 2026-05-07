/* ===== Auth Types ===== */
export interface User {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  settings: {
    theme: "dark" | "light";
  };
  createdAt: string;
  updatedAt: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

/* ===== Prediction Types ===== */
export type TumorClass = "glioma" | "meningioma" | "pituitary" | "no_tumour";

export interface ClassPrediction {
  class: TumorClass;
  confidence: number;
}

export interface PredictionResult {
  prediction: TumorClass;
  confidence: number;
  all_predictions: ClassPrediction[];
}

/* ===== History Types ===== */
export interface AnalysisRecord {
  _id: string;
  userId: string;
  imageData: string;
  prediction: TumorClass;
  confidence: number;
  allPredictions: ClassPrediction[];
  customName: string;
  createdAt: string;
}

/* ===== Tumor Info Types ===== */
export interface TumorInfo {
  name: string;
  displayName: string;
  description: string;
  causes: string[];
  symptoms: string[];
  impacts: string[];
  treatment: string[];
  cure: string;
  color: string;
  icon: string;
}

/* ===== API Response Types ===== */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/* ===== NextAuth Extensions ===== */
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      image?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
  }
}
