"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { User, Mail, Lock, Camera, Pencil, Save, X } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "../../dashboard.css";
import "../../auth.css";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [profileImage, setProfileImage] = useState<string>(session?.user?.image || "");

  // Sync form with session data when it loads
  useEffect(() => {
    if (session?.user) {
      setForm((prev) => ({
        ...prev,
        name: session.user.name || "",
        email: session.user.email || "",
      }));
      setProfileImage(session.user.image || "");
    }
  }, [session]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      await axios.patch("/api/user", {
        name: form.name,
        email: form.email,
        currentPassword: form.currentPassword || undefined,
        newPassword: form.newPassword || undefined,
        profileImage: profileImage || undefined,
      });
      await update({ name: form.name, email: form.email, image: profileImage });
      toast.success("Profile updated successfully");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="page-title">User Profile</h1>
          <p className="page-subtitle">Manage your institutional identity and security</p>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="glass"
          style={{ padding: "0.75rem 1.5rem", borderRadius: "12px", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, border: "none", cursor: "pointer" }}
        >
          {isEditing ? <X size={18} /> : <Pencil size={18} />}
          <span>{isEditing ? "Cancel" : "Edit Profile"}</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* User Card */}
        <div className="glass-card" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <div style={{ position: "relative" }}>
             <div className="user-avatar" style={{ width: 100, height: 100, fontSize: "2rem", borderRadius: "24px" }}>
               {profileImage ? (
                 <img src={profileImage} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px" }} />
               ) : (
                 session?.user?.name?.[0]?.toUpperCase() || "U"
               )}
             </div>
             {isEditing && (
               <label style={{ position: "absolute", bottom: -5, right: -5, width: 36, height: 36, borderRadius: "50%", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "4px solid var(--card)" }}>
                 <Camera size={18} />
                 <input type="file" hidden onChange={handleImageChange} />
               </label>
             )}
          </div>
          <div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{session?.user?.name}</h2>
            <p style={{ color: "var(--secondary)" }}>{session?.user?.email}</p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
               <div className="result-badge result-normal" style={{ margin: 0, padding: "0.25rem 0.75rem", fontSize: "0.7rem" }}>Verified Researcher</div>
               <div className="result-badge" style={{ background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", margin: 0, padding: "0.25rem 0.75rem", fontSize: "0.7rem" }}>Pro Account</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-card">
            <h3 style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>Personal Information</h3>
            <div className="space-y-4">
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Full Name</label>
                <div className="input-container">
                  <User size={18} className="input-icon" />
                  <input 
                    className="auth-input" 
                    value={form.name} 
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Email Address</label>
                <div className="input-container">
                  <Mail size={18} className="input-icon" />
                  <input 
                    className="auth-input" 
                    value={form.email} 
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="glass-card animate-fade-in-up">
              <h3 style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>Security</h3>
              <div className="space-y-4">
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Current Password</label>
                  <div className="input-container">
                    <Lock size={18} className="input-icon" />
                    <input 
                      type="password"
                      className="auth-input" 
                      placeholder="••••••••"
                      value={form.currentPassword}
                      onChange={(e) => setForm({...form, currentPassword: e.target.value})}
                    />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">New Password</label>
                    <div className="input-container">
                      <Lock size={18} className="input-icon" />
                      <input 
                        type="password"
                        className="auth-input" 
                        placeholder="••••••••"
                        value={form.newPassword}
                        onChange={(e) => setForm({...form, newPassword: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Confirm New Password</label>
                    <div className="input-container">
                      <Lock size={18} className="input-icon" />
                      <input 
                        type="password"
                        className="auth-input" 
                        placeholder="••••••••"
                        value={form.confirmPassword}
                        onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isEditing && (
            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Saving Changes..." : "Update Profile"}
              {!isLoading && <Save size={18} />}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
