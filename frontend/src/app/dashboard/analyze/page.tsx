"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { 
  Upload, 
  Brain, 
  Zap, 
  ShieldCheck, 
  X, 
  Save, 
  Activity,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { usePrediction } from "@/hooks/usePrediction";
import { useHistory } from "@/hooks/useHistory";
import { TUMOR_INFO } from "@/lib/constants";
import "../../dashboard.css";

export default function AnalyzePage() {
  const { result, isLoading, uploadedImage, predict, reset } = usePrediction();
  const { saveAnalysis } = useHistory();
  const [isSaving, setIsSaving] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) predict(file);
  }, [predict]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
    disabled: isLoading
  });

  const handleSave = async () => {
    if (!result || !uploadedImage) return;
    setIsSaving(true);
    await saveAnalysis({
      imageData: uploadedImage,
      prediction: result.prediction,
      confidence: result.confidence,
      allPredictions: result.all_predictions,
    });
    setIsSaving(false);
  };

  const currentInfo = result ? TUMOR_INFO[result.prediction] : null;

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Analyze MRI Scan</h1>
        <p className="page-subtitle">Upload a brain MRI image for clinical-grade AI analysis</p>
      </div>

      <div className="analysis-container">
        {/* Left Column: Upload & Preview */}
        <div className="space-y-6">
          {!uploadedImage ? (
            <div 
              {...getRootProps()} 
              className={`upload-zone ${isDragActive ? "active" : ""}`}
            >
              <input {...getInputProps()} />
              <div className="upload-icon">
                <Upload size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                  {isDragActive ? "Drop scan here" : "Click or drag MRI scan"}
                </h3>
                <p style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>
                  Supports DICOM, PNG, JPG (Max 10MB)
                </p>
              </div>
              <div className="glass" style={{ padding: "0.75rem 1.5rem", borderRadius: "12px", fontWeight: 600 }}>
                Select File
              </div>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "1rem", position: "relative" }}>
              <div className="mri-preview">
                <Image 
                  src={uploadedImage} 
                  alt="MRI Preview" 
                  fill 
                  className="object-contain"
                />
              </div>
              {!isLoading && (
                <button 
                  onClick={reset}
                  style={{ position: "absolute", top: "1.5rem", right: "1.5rem", width: 40, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.5)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", border: "none" }}
                >
                  <X size={20} />
                </button>
              )}
            </div>
          )}

          {/* Features / Info */}
          <div className="card-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
             <div className="glass-card" style={{ padding: "1.5rem" }}>
                <Zap size={20} style={{ color: "var(--primary)", marginBottom: "0.75rem" }} />
                <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.25rem" }}>Fast Inference</div>
                <p style={{ fontSize: "0.8rem", color: "var(--secondary)" }}>Results processed in real-time</p>
             </div>
             <div className="glass-card" style={{ padding: "1.5rem" }}>
                <ShieldCheck size={20} style={{ color: "#10b981", marginBottom: "0.75rem" }} />
                <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.25rem" }}>Encrypted</div>
                <p style={{ fontSize: "0.8rem", color: "var(--secondary)" }}>End-to-end data privacy</p>
             </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="glass-card" style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <div className="animate-float" style={{ marginBottom: "2rem" }}>
                <Brain size={64} style={{ color: "var(--primary)", opacity: 0.5 }} />
              </div>
              <h3 style={{ marginBottom: "0.5rem" }}>Analyzing Neural Pathways...</h3>
              <p style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>Our AI is processing 512+ features from the MRI scan</p>
            </div>
          ) : result ? (
            <div className="space-y-6">
              <div className="prediction-result animate-fade-in-up">
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                  <div 
                    style={{ width: 56, height: 56, borderRadius: "16px", background: `${currentInfo?.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}
                  >
                    {currentInfo?.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--secondary)", textTransform: "uppercase", letterSpacing: "1px" }}>Classification</div>
                    <div style={{ fontSize: "1.5rem", fontWeight: 800, color: currentInfo?.color }}>{currentInfo?.displayName}</div>
                  </div>
                </div>

                <div style={{ marginBottom: "2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "0.75rem" }}>
                    <span style={{ fontWeight: 600, color: "var(--secondary)" }}>Confidence Score</span>
                    <span style={{ fontSize: "1.75rem", fontWeight: 800 }}>{result.confidence.toFixed(1)}%</span>
                  </div>
                  <div className="confidence-bar-container">
                    <div className="confidence-bar" style={{ width: `${result.confidence}%`, background: currentInfo?.color }}></div>
                  </div>
                </div>

                <button 
                  className="auth-submit-btn" 
                  style={{ marginTop: "1rem" }}
                  onClick={handleSave}
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : "Save Analysis to History"}
                  {!isSaving && <Save size={18} />}
                </button>
              </div>

              {/* Case 1: Tumor Detected - Detailed Insights */}
              {result.prediction !== "no_tumour" ? (
                <div className="animate-fade-in-up">
                  <div className="glass-card" style={{ marginBottom: "1.5rem" }}>
                    <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <AlertTriangle size={20} color="#f43f5e" />
                      Medical Insights: {currentInfo?.displayName}
                    </h3>
                    <p style={{ color: "var(--secondary)", lineHeight: 1.6, fontSize: "0.95rem" }}>{currentInfo?.description}</p>
                  </div>

                  <div className="card-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                    <div className="glass-card" style={{ padding: "1.5rem" }}>
                      <h4 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)" }}>Symptoms</h4>
                      <ul className="space-y-2">
                        {currentInfo?.symptoms.map((s, i) => (
                          <li key={i} style={{ fontSize: "0.85rem", color: "var(--secondary)", display: "flex", gap: "0.5rem" }}>
                            <div style={{ width: 4, height: 4, borderRadius: "50%", background: currentInfo.color, marginTop: 6 }}></div>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="glass-card" style={{ padding: "1.5rem" }}>
                      <h4 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)" }}>Impacts & Effects</h4>
                      <ul className="space-y-2">
                        {currentInfo?.impacts.map((imp, i) => (
                          <li key={i} style={{ fontSize: "0.85rem", color: "var(--secondary)", display: "flex", gap: "0.5rem" }}>
                            <Activity size={14} style={{ marginTop: 2, flexShrink: 0 }} />
                            {imp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="glass-card" style={{ marginTop: "1.5rem" }}>
                    <h4 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "1rem", color: "#10b981" }}>Treatments & Cure</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                      <div>
                        <p style={{ fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.75rem" }}>Standard Procedures:</p>
                        <ul className="space-y-2">
                          {currentInfo?.treatment.map((t, i) => (
                            <li key={i} style={{ fontSize: "0.85rem", color: "var(--secondary)", display: "flex", gap: "0.5rem" }}>
                              <CheckCircle2 size={14} style={{ marginTop: 2, flexShrink: 0 }} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="glass" style={{ padding: "1rem", borderRadius: "12px" }}>
                        <p style={{ fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.5rem" }}>Prognosis:</p>
                        <p style={{ fontSize: "0.85rem", color: "var(--secondary)", lineHeight: 1.5 }}>{currentInfo?.cure}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Case 2: No Tumor - Show all 3 tumor types info */
                <div className="animate-fade-in-up">
                  <div className="glass-card" style={{ marginBottom: "2rem", border: "1px solid #10b981", background: "rgba(16, 185, 129, 0.05)" }}>
                    <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem", color: "#10b981", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <CheckCircle2 size={24} />
                      Healthy Scan Confirmed
                    </h3>
                    <p style={{ color: "var(--secondary)", fontSize: "0.95rem" }}>{currentInfo?.description}</p>
                  </div>

                  <h3 style={{ fontSize: "1.2rem", marginBottom: "1.5rem", fontWeight: 800 }}>Know the Signs: Tumor Awareness</h3>
                  <div className="space-y-4">
                    {Object.entries(TUMOR_INFO).filter(([key]) => key !== "no_tumour").map(([key, info]) => (
                      <div key={key} className="glass-card" style={{ padding: "1.5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                          <div style={{ width: 40, height: 40, borderRadius: "10px", background: `${info.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
                            {info.icon}
                          </div>
                          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: info.color }}>{info.displayName}</h4>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "1.5rem" }}>
                          <div>
                            <p style={{ fontSize: "0.85rem", color: "var(--secondary)", marginBottom: "1rem" }}>{info.description}</p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                              <div>
                                <p style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--secondary)", marginBottom: "0.5rem" }}>Key Symptoms</p>
                                <ul className="space-y-1">
                                  {info.symptoms.slice(0, 3).map((s, i) => <li key={i} style={{ fontSize: "0.75rem", color: "var(--secondary)" }}>• {s}</li>)}
                                </ul>
                              </div>
                              <div>
                                <p style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--secondary)", marginBottom: "0.5rem" }}>Treatment</p>
                                <ul className="space-y-1">
                                  {info.treatment.slice(0, 3).map((t, i) => <li key={i} style={{ fontSize: "0.75rem", color: "var(--secondary)" }}>• {t}</li>)}
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div className="glass" style={{ padding: "1rem", borderRadius: "12px", height: "fit-content" }}>
                             <p style={{ fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.5rem" }}>Systemic Impact:</p>
                             <ul className="space-y-2">
                               {info.impacts.slice(0, 2).map((imp, i) => <li key={i} style={{ fontSize: "0.75rem", color: "var(--secondary)" }}>{imp}</li>)}
                             </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card" style={{ textAlign: "center", padding: "5rem 2rem", background: "transparent", borderStyle: "dashed" }}>
               <Activity size={48} style={{ color: "var(--border)", marginBottom: "1.5rem" }} />
               <h3 style={{ color: "var(--secondary)" }}>Awaiting Analysis</h3>
               <p style={{ color: "var(--secondary)", fontSize: "0.85rem", maxWidth: "240px", margin: "1rem auto 0" }}>
                 Upload an image on the left to begin the deep learning diagnostic process.
               </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
