import Link from "next/link";
import { Brain, ArrowRight, Target, Users, ShieldCheck, Sparkles, Activity, Globe, Heart } from "lucide-react";
import Awareness from "@/components/landing/Awareness";
import TumorTypes from "@/components/landing/TumorTypes";

export default function AboutPage() {
  return (
    <main className="w-full flex flex-col items-center bg-slate-50 dark:bg-slate-950 min-h-screen selection:bg-blue-200 dark:selection:bg-blue-900 overflow-x-hidden">
      
      {/* ──────────────────────────────────────────────────────────────────────────
          STREET-SMART NAVIGATION
          ────────────────────────────────────────────────────────────────────────── */}
      <nav className="w-full sticky top-0 z-[100] backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex justify-between items-center w-full">
          <Link href="/" className="flex items-center gap-3 group transition-transform active:scale-95">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-6 transition-all">
              <Brain size={20} className="text-white" />
            </div>
            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">NeuroScan</span>
          </Link>
          
          <div className="flex items-center gap-6 sm:gap-10">
            <Link href="/" className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-blue-600 after:rounded-full">About</span>
            <Link href="/login" className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors hidden xs:block">Sign In</Link>
            <Link
              href="/register"
              className="hidden sm:flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-full bg-slate-900 dark:bg-blue-600 text-white hover:shadow-2xl hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ──────────────────────────────────────────────────────────────────────────
          HERO: ABSOLUTELY CENTERED
          ────────────────────────────────────────────────────────────────────────── */}
      <section className="w-full relative py-24 sm:py-32 lg:py-40 flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-0">
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-purple-400/20 dark:bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse delay-700" />
        </div>

        <div className="max-w-4xl w-full relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-10 animate-fade-in-up">
            <Sparkles size={14} /> 
            Our Mission
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-[1.05] animate-fade-in-up">
            The Future of <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">Neuro-Imaging</span>
          </h1>
          
          <p className="text-lg sm:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in-up delay-200">
            We are a team of neuroscientists and AI engineers dedicated to making brain tumor detection instant, accurate, and accessible to everyone, everywhere.
          </p>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────────────
          STATS GRID
          ────────────────────────────────────────────────────────────────────────── */}
      <section className="w-full py-16 bg-white dark:bg-slate-900/50 border-y border-slate-200/50 dark:border-slate-800/50 flex justify-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
            <div className="flex flex-col gap-2">
              <span className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">95%+</span>
              <span className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Accuracy</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">&lt;30s</span>
              <span className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Speed</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">700k+</span>
              <span className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Impact</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">24/7</span>
              <span className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────────────
          CORE VALUES: RESPONSIVE CARDS
          ────────────────────────────────────────────────────────────────────────── */}
      <section className="w-full py-24 sm:py-32 flex justify-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Our Core Philosophy</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {/* Card 1 */}
            <div className="group p-8 sm:p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/5 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Target size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-4">Unmatched Precision</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Our neural networks are trained on multi-continental datasets, ensuring bias-free and high-precision diagnostics.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="group p-8 sm:p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/5 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Globe size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-4">Global Access</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                We believe that life-saving technology shouldn't be gated. Our cloud system works on any browser.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="group p-8 sm:p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/5 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-4">Patient Care</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Speed isn't just about efficiency; it's about giving patients and families answers when they need them most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────────────
          REUSED COMPONENTS: THEME-AWARE
          ────────────────────────────────────────────────────────────────────────── */}
      <div className="w-full flex flex-col items-center bg-white dark:bg-slate-950">
        <Awareness />
        <TumorTypes />
      </div>

      {/* ──────────────────────────────────────────────────────────────────────────
          CTA: RESPONSIVE & THEME-AWARE
          ────────────────────────────────────────────────────────────────────────── */}
      <section className="w-full pb-24 sm:pb-32 px-6 flex justify-center">
        <div className="max-w-6xl w-full">
          <div className="relative p-10 sm:p-20 rounded-[3rem] bg-blue-600 dark:bg-blue-600 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-blue-500/20">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent scale-150" />
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">
                Ready to Join the Revolution?
              </h2>
              <p className="text-blue-50 text-lg sm:text-xl mb-12 max-w-2xl mx-auto font-medium">
                Start your journey with NeuroScan today and experience the future of medical diagnostics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link 
                  href="/register" 
                  className="px-10 py-5 bg-white text-blue-600 font-bold rounded-full hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
                >
                  Create Account
                </Link>
                <Link 
                  href="/login" 
                  className="px-10 py-5 bg-blue-700/30 text-white font-bold rounded-full backdrop-blur-md border border-white/20 hover:bg-blue-700/50 transition-all hover:scale-105 active:scale-95"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────────────────
          FOOTER: CLEAN & CENTERED
          ────────────────────────────────────────────────────────────────────────── */}
      <footer className="w-full py-16 sm:py-20 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-blue-600 flex items-center justify-center">
                <Brain size={16} className="text-white" />
              </div>
              <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight">NeuroScan AI</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm text-center font-medium leading-relaxed">
              Advancing human health through the power of neural intelligence and cloud technology.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16 text-sm font-bold text-slate-400">
            <Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-widest">Privacy</Link>
            <Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-widest">Terms</Link>
            <Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-widest">Security</Link>
            <Link href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-widest">Contact</Link>
          </div>
          
          <div className="text-[10px] sm:text-xs font-bold text-slate-300 dark:text-slate-700 uppercase tracking-[0.3em]">
            © 2026 NeuroScan Global Technologies Inc.
          </div>
        </div>
      </footer>
    </main>
  );
}