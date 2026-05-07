"use client";

import { useState } from "react";
import { useThemeStore } from "@/stores/themeStore";
import { Moon, Sun, Monitor, Bell, Shield, Cloud, Mail } from "lucide-react";
import "../../dashboard.css";

export default function SettingsPage() {
  const { theme, setTheme } = useThemeStore();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [desktopNotifications, setDesktopNotifications] = useState(false);

  const themes = [
    { key: "light" as const, label: "Light Mode", icon: Sun, desc: "Clean and professional" },
    { key: "dark" as const, label: "Dark Mode", icon: Moon, desc: "Optimized for low light" },
  ];

  return (
    <div className="animate-fade-in-up" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="page-header">
        <h1 className="page-title">Application Settings</h1>
        <p className="page-subtitle">Configure your workspace and notification preferences</p>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <div className="glass-card">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <Monitor size={20} color="var(--primary)" />
            <h3 style={{ fontSize: "1.1rem" }}>Appearance</h3>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {themes.map((t) => {
              const Icon = t.icon;
              const isActive = theme === t.key;
              return (
                <div 
                  key={t.key}
                  onClick={() => setTheme(t.key)}
                  className={`glass ${isActive ? "active-theme" : ""}`}
                  style={{ 
                    padding: "1.5rem", 
                    borderRadius: "20px", 
                    cursor: "pointer", 
                    transition: "all 0.2s ease",
                    border: isActive ? "2px solid var(--primary)" : "1.5px solid var(--border)",
                    background: isActive ? "rgba(37, 99, 235, 0.05)" : "var(--card)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "12px", background: isActive ? "var(--primary)" : "var(--input)", color: isActive ? "white" : "var(--secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: isActive ? "var(--primary)" : "var(--foreground)" }}>{t.label}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--secondary)" }}>{t.desc}</div>
                    </div>
                  </div>
                  {isActive && (
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary)", textAlign: "right" }}>
                      Active
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card" style={{ flex: 1, display: "flex", flexDirection: "column", padding: "2.5rem" }}>
           <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            <div style={{ width: 48, height: 48, borderRadius: "14px", background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bell size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Notification Preferences</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--secondary)" }}>Control how you receive analysis reports and system alerts</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", borderRadius: "20px", background: "var(--input)", border: "1px solid var(--border)" }}>
               <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                 <div style={{ width: 40, height: 40, borderRadius: "10px", background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                   <Mail size={20} />
                 </div>
                 <div>
                   <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "0.25rem" }}>Email Alerts</div>
                   <div style={{ fontSize: "0.9rem", color: "var(--secondary)", maxWidth: "400px" }}>Receive detailed diagnostic reports directly in your inbox after each MRI analysis is completed.</div>
                 </div>
               </div>
               <div 
                 onClick={() => setEmailAlerts(!emailAlerts)}
                 style={{ 
                   width: 60, 
                   height: 32, 
                   borderRadius: "30px", 
                   padding: "4px", 
                   position: "relative", 
                   cursor: "pointer", 
                   background: emailAlerts ? "var(--primary)" : "var(--border)",
                   transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                 }}
               >
                  <div style={{ 
                    width: 24, 
                    height: 24, 
                    background: "white", 
                    borderRadius: "50%", 
                    position: "absolute", 
                    left: emailAlerts ? "32px" : "4px",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.15)"
                  }}></div>
               </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", borderRadius: "20px", background: "var(--input)", border: "1px solid var(--border)" }}>
               <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                 <div style={{ width: 40, height: 40, borderRadius: "10px", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", display: "flex", alignItems: "center", justifyContent: "center" }}>
                   <Monitor size={20} />
                 </div>
                 <div>
                   <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "0.25rem" }}>Desktop Notifications</div>
                   <div style={{ fontSize: "0.9rem", color: "var(--secondary)", maxWidth: "400px" }}>Show real-time browser alerts when the neural network completes its inference on your uploaded scans.</div>
                 </div>
               </div>
               <div 
                 onClick={() => setDesktopNotifications(!desktopNotifications)}
                 style={{ 
                   width: 60, 
                   height: 32, 
                   borderRadius: "30px", 
                   padding: "4px", 
                   position: "relative", 
                   cursor: "pointer", 
                   background: desktopNotifications ? "var(--primary)" : "var(--border)",
                   transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                 }}
               >
                  <div style={{ 
                    width: 24, 
                    height: 24, 
                    background: "white", 
                    borderRadius: "50%", 
                    position: "absolute", 
                    left: desktopNotifications ? "32px" : "4px",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.15)"
                  }}></div>
               </div>
            </div>

            <div style={{ marginTop: "auto", padding: "1.5rem", borderRadius: "20px", background: "rgba(37, 99, 235, 0.03)", border: "1px dashed var(--primary)" }}>
                <p style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 600, textAlign: "center" }}>
                  Notification settings are synchronized across all your devices.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
