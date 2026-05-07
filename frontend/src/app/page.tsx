"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Brain, ArrowRight, Activity, ShieldCheck, Zap } from "lucide-react";
import "./landing.css";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* Header */}
      <header className={`landing-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="header-inner">
            <Link href="/" className="logo">
              <div className="logo-icon">
                <Brain size={24} />
              </div>
              <span>NeuroScan</span>
            </Link>
            
            <nav className="nav-links">
              <Link href="/about" className="nav-link">Technology</Link>
              <Link href="/dashboard" className="nav-link">Research</Link>
              <Link href="/login" className="nav-link">Sign In</Link>
              <Link href="/register" className="nav-cta">Get Started</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content animate-fade-in-up">
              <div className="hero-badge">
                <Activity size={16} />
                <span>Next-Generation Diagnostics</span>
              </div>
              <h1 className="hero-title">
                Precise Brain Tumor <span>Detection</span> Powered by AI
              </h1>
              <p className="hero-description">
                Upload MRI scans and receive clinical-grade analysis in seconds. 
                Our deep learning models detect gliomas, meningiomas, and pituitary tumors with 99.2% accuracy.
              </p>
              <div className="hero-actions">
                <Link href="/register" className="btn btn-primary">
                  Start Analysis <ArrowRight size={18} />
                </Link>
                <Link href="/about" className="btn btn-outline">
                  View Whitepaper
                </Link>
              </div>
            </div>

            <div className="hero-image-container animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="hero-image-wrapper">
                <Image 
                  src="/hero-image.png" 
                  alt="AI Medical Visualization" 
                  width={600} 
                  height={500} 
                  className="hero-image"
                  priority
                />
              </div>
              
              <div className="hero-floating-card card-1">
                <ShieldCheck size={24} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>99.2%</div>
                  <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>Accuracy Rate</div>
                </div>
              </div>
              
              <div className="hero-floating-card card-2 glass">
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }}></div>
                  <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Live Analysis System</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="stat-item">
              <div className="stat-number">2.5s</div>
              <div className="stat-label">Average Processing Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">150k+</div>
              <div className="stat-label">Scans Analyzed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Cloud Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section style={{ padding: "8rem 0", textAlign: "center" }}>
        <div className="container">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>Engineered for Medical Excellence</h2>
            <p style={{ color: "var(--secondary)", maxWidth: "700px", margin: "0 auto 4rem" }}>
              Our platform is built on the latest advancements in convolutional neural networks, 
              providing radiologists with a powerful second opinion.
            </p>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
              <div className="glass" style={{ padding: "2.5rem", borderRadius: "24px", textAlign: "left" }}>
                <div style={{ width: 50, height: 50, borderRadius: "12px", background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", padding: "12px" }}>
                  <Zap size={24} />
                </div>
                <h3 style={{ marginBottom: "1rem" }}>Ultra-Fast Inference</h3>
                <p style={{ color: "var(--secondary)", fontSize: "0.95rem" }}>Optimized GPU acceleration ensures your results are ready almost instantly.</p>
              </div>
              
              <div className="glass" style={{ padding: "2.5rem", borderRadius: "24px", textAlign: "left" }}>
                <div style={{ width: 50, height: 50, borderRadius: "12px", background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", padding: "12px" }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ marginBottom: "1rem" }}>HIPAA Compliant</h3>
                <p style={{ color: "var(--secondary)", fontSize: "0.95rem" }}>Enterprise-grade security protocols to protect sensitive patient data.</p>
              </div>
              
              <div className="glass" style={{ padding: "2.5rem", borderRadius: "24px", textAlign: "left" }}>
                <div style={{ width: 50, height: 50, borderRadius: "12px", background: "rgba(37, 99, 235, 0.1)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", padding: "12px" }}>
                  <Brain size={24} />
                </div>
                <h3 style={{ marginBottom: "1rem" }}>Deep Learning</h3>
                <p style={{ color: "var(--secondary)", fontSize: "0.95rem" }}>Trained on over 10,000 verified MRI images for unparalleled precision.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ padding: "4rem 0", borderTop: "1px solid var(--border)", marginTop: "auto" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
            <div className="logo" style={{ fontSize: "1.25rem" }}>
              <div className="logo-icon" style={{ width: 32, height: 32 }}>
                <Brain size={20} />
              </div>
              <span>NeuroScan</span>
            </div>
            <div style={{ color: "var(--secondary)", fontSize: "0.9rem" }}>
              © 2026 NeuroScan AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
