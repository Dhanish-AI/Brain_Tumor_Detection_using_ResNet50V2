import mongoose, { Schema, models, model } from "mongoose";

export interface IAnalysisHistory {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  imageData: string; // base64 encoded image
  prediction: "glioma" | "meningioma" | "pituitary" | "no_tumour";
  confidence: number;
  allPredictions: { class: string; confidence: number }[];
  customName: string;
  createdAt: Date;
}

const AnalysisHistorySchema = new Schema<IAnalysisHistory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    imageData: {
      type: String,
      required: true,
    },
    prediction: {
      type: String,
      enum: ["glioma", "meningioma", "pituitary", "no_tumour"],
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    allPredictions: [
      {
        class: { type: String, required: true },
        confidence: { type: Number, required: true },
      },
    ],
    customName: {
      type: String,
      default: "Untitled Analysis",
      trim: true,
      maxlength: 100,
    },
  },
  {
    timestamps: true,
    collection: "analysis_history",
  }
);

// Index for efficient querying by user and date
AnalysisHistorySchema.index({ userId: 1, createdAt: -1 });

const AnalysisHistory =
  models.AnalysisHistory ||
  model<IAnalysisHistory>("AnalysisHistory", AnalysisHistorySchema);

export default AnalysisHistory;
