"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Brain, Mail, Lock, User, ArrowRight, ShieldCheck, CheckCircle, Zap, Eye, EyeOff } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "../../auth.css";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name || form.name.length < 2) errs.name = "Full name is required";
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email format";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await axios.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      toast.success("Account created successfully!");
      router.push("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || "Registration failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Left Panel */}
      <div className="auth-brand-panel">
        <div className="brand-content animate-fade-in-up">
          <div className="brand-logo-large">
            <Brain size={48} color="white" />
          </div>
          <h1 className="brand-title">Join NeuroScan</h1>
          <p className="brand-text">
            Get access to the world&apos;s most advanced brain tumor detection platform. 
            Secure, reliable, and incredibly fast.
          </p>
          
          <div className="feature-list">
            <div className="feature-item">
              <CheckCircle size={22} color="#10b981" />
              <span style={{ fontWeight: 600 }}>Unlimited MRI Scans Analysis</span>
            </div>
            <div className="feature-item">
              <CheckCircle size={22} color="#10b981" />
              <span style={{ fontWeight: 600 }}>Detailed Patient History Tracking</span>
            </div>
            <div className="feature-item">
              <CheckCircle size={22} color="#10b981" />
              <span style={{ fontWeight: 600 }}>Enterprise-grade Data Security</span>
            </div>
            <div className="feature-item">
              <Zap size={22} color="#f59e0b" />
              <span style={{ fontWeight: 600 }}>Priority Cloud Processing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-wrapper animate-fade-in-up">
          <div className="auth-header">
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Start your 14-day free trial of NeuroScan Pro</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-container">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  className={`auth-input ${errors.name ? "error" : ""}`}
                  placeholder="Dr. John Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              {errors.name && <p className="error-message">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-container">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className={`auth-input ${errors.email ? "error" : ""}`}
                  placeholder="jsmith@hospital.org"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label className="form-label">Password</label>
                <div className="input-container">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`auth-input ${errors.password ? "error" : ""}`}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="error-message">{errors.password}</p>}
              </div>
              <div>
                <label className="form-label">Confirm</label>
                <div className="input-container">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className={`auth-input ${errors.confirmPassword ? "error" : ""}`}
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="password-toggle"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
              </div>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Start Free Trial"}
              {!isLoading && <ArrowRight size={20} />}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account?{" "}
            <Link href="/login" className="auth-link">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
