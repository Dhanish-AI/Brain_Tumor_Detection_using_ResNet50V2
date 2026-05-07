"use client";

import { useHistory } from "@/hooks/useHistory";
import Image from "next/image";
import { 
  History, 
  Trash2, 
  Edit3, 
  ExternalLink,
  Search,
  Filter,
  AlertCircle,
  Download
} from "lucide-react";
import { TUMOR_INFO } from "@/lib/constants";
import "../../dashboard.css";

export default function HistoryPage() {
  const { records, isLoading, deleteAnalysis, renameAnalysis } = useHistory();
  
  const downloadAsCSV = () => {
    if (records.length === 0) return;
    
    const headers = ["ID", "Name", "Date", "Prediction", "Confidence %"];
    const rows = records.map(record => [
      record._id,
      record.customName || `Analysis ${record._id.slice(-4)}`,
      new Date(record.createdAt).toLocaleString(),
      TUMOR_INFO[record.prediction].displayName,
      record.confidence.toFixed(2)
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `neuroscan_history_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 className="page-title">Analysis History</h1>
          <p className="page-subtitle">Revisit and manage your clinical diagnostic records</p>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
           <div className="glass" style={{ padding: "0.5rem 1rem", borderRadius: "10px", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--secondary)", fontSize: "0.9rem" }}>
             <Filter size={16} />
             <span>Filter</span>
           </div>
           <div className="glass" style={{ padding: "0.5rem 1rem", borderRadius: "10px", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--secondary)", fontSize: "0.9rem" }}>
             <Search size={16} />
             <span>Search</span>
           </div>
           <button 
             onClick={downloadAsCSV}
             className="glass hover:bg-blue-600 hover:text-white transition-all" 
             style={{ padding: "0.5rem 1rem", borderRadius: "10px", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--primary)", fontSize: "0.9rem", border: "1px solid var(--primary)", fontWeight: 700 }}
             disabled={records.length === 0}
           >
             <Download size={16} />
             <span>Export CSV</span>
           </button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: "1.5rem" }}>
        {isLoading ? (
          <div style={{ padding: "4rem", textAlign: "center", color: "var(--secondary)" }}>
             <div className="animate-float" style={{ marginBottom: "1rem" }}>
               <History size={48} />
             </div>
             <p>Loading your history...</p>
          </div>
        ) : records.length === 0 ? (
          <div style={{ padding: "4rem", textAlign: "center", color: "var(--secondary)" }}>
             <AlertCircle size={48} style={{ marginBottom: "1rem", opacity: 0.5 }} />
             <h3 style={{ color: "var(--foreground)", marginBottom: "0.5rem" }}>No Analyses Yet</h3>
             <p>Start your first analysis to see it here.</p>
          </div>
        ) : (
          <div className="history-list">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 150px 150px 120px", padding: "1rem", borderBottom: "1px solid var(--border)", color: "var(--secondary)", fontSize: "0.85rem", fontWeight: 700 }}>
               <div>RECORD DETAILS</div>
               <div style={{ textAlign: "center" }}>STATUS</div>
               <div style={{ textAlign: "center" }}>CONFIDENCE</div>
               <div style={{ textAlign: "right" }}>ACTIONS</div>
            </div>
            {records.map((record) => {
              const info = TUMOR_INFO[record.prediction];
              return (
                <div key={record._id} className="history-item" style={{ border: "none", borderBottom: "1px solid var(--border)", borderRadius: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 150px 150px 120px", alignItems: "center" }}>
                   <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div style={{ width: 48, height: 48, borderRadius: "8px", overflow: "hidden", position: "relative" }}>
                        <Image src={record.imageData} alt="MRI" fill className="object-cover" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{record.customName || `Analysis ${record._id.slice(-4)}`}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--secondary)" }}>{new Date(record.createdAt).toLocaleDateString()} • {new Date(record.createdAt).toLocaleTimeString()}</div>
                      </div>
                   </div>
                   
                   <div style={{ display: "flex", justifyContent: "center" }}>
                      <div 
                        className="result-badge" 
                        style={{ background: `${info.color}15`, color: info.color, margin: 0, padding: "0.25rem 0.75rem", fontSize: "0.75rem" }}
                      >
                        {info.displayName}
                      </div>
                   </div>

                   <div style={{ textAlign: "center", fontWeight: 800, fontSize: "1.1rem" }}>
                      {record.confidence.toFixed(1)}%
                   </div>

                   <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                      <button 
                        onClick={() => {
                          const name = prompt("Enter new name:", record.customName || "");
                          if (name) renameAnalysis(record._id, name);
                        }}
                        style={{ padding: "0.5rem", borderRadius: "8px", background: "var(--input)", color: "var(--secondary)", border: "none" }}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteAnalysis(record._id)}
                        style={{ padding: "0.5rem", borderRadius: "8px", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "none" }}
                      >
                        <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
