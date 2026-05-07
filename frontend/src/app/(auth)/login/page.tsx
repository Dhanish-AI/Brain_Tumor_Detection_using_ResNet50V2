"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Brain, Mail, Lock, ArrowRight, ShieldCheck, Activity, Zap, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import "../../auth.css";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email format";
    if (!form.password) errs.password = "Password is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (res?.error) {
        toast.error(res.error);
      } else {
        toast.success("Welcome back to NeuroScan");
        router.push("/dashboard/analyze");
      }
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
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
          <h1 className="brand-title">NeuroScan</h1>
          <p className="brand-text">
            Advancing precision medicine through artificial intelligence. 
            Join thousands of professionals using our platform for rapid MRI analysis.
          </p>
          
          <div className="feature-list">
            <div className="feature-item">
              <ShieldCheck size={24} />
              <div>
                <div style={{ fontWeight: 700 }}>HIPAA Compliant</div>
                <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>Secure medical data handling</div>
              </div>
            </div>
            <div className="feature-item">
              <Activity size={24} />
              <div>
                <div style={{ fontWeight: 700 }}>Real-time Analysis</div>
                <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>Results in under 3 seconds</div>
              </div>
            </div>
            <div className="feature-item">
              <Zap size={24} />
              <div>
                <div style={{ fontWeight: 700 }}>99.2% Accuracy</div>
                <div style={{ fontSize: "0.85rem", opacity: 0.8 }}>State-of-the-art neural networks</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-wrapper animate-fade-in-up">
          <div className="auth-header">
            <h2 className="auth-title">Welcome back</h2>
            <p className="auth-subtitle">Sign in to your account to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-container">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className={`auth-input ${errors.email ? "error" : ""}`}
                  placeholder="name@institute.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-container">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className={`auth-input ${errors.password ? "error" : ""}`}
                  placeholder="••••••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="error-message">{errors.password}</p>}
            </div>

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Access Dashboard"}
              {!isLoading && <ArrowRight size={20} />}
            </button>
          </form>

          <div className="auth-footer">
            Don&apos;t have an account yet?{" "}
            <Link href="/register" className="auth-link">Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
