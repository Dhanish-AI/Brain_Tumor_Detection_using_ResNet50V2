"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Brain, 
  ScanLine, 
  History, 
  UserCircle, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Bell
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import "../dashboard.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Analyze", path: "/dashboard/analyze", icon: ScanLine },
    { name: "History", path: "/dashboard/history", icon: History },
    { name: "Profile", path: "/dashboard/profile", icon: UserCircle },
    { name: "Settings", path: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="dashboard-shell">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-bottom flex items-center justify-between px-6 z-[110] glass">
        <div className="logo" style={{ fontSize: "1.2rem" }}>
          <div className="logo-icon" style={{ width: 32, height: 32 }}>
            <Brain size={20} />
          </div>
          <span>NeuroScan</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link href="/" className="logo">
            <div className="logo-icon">
              <Brain size={24} />
            </div>
            <span>NeuroScan</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path} 
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-mini">
            <div className="user-avatar">
              {session?.user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--foreground)", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                {session?.user?.name || "User Account"}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--secondary)", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                {session?.user?.email || "Pro Member"}
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => signOut({ callbackUrl: "/" })}
            className="nav-item" 
            style={{ marginTop: "1rem", width: "100%", border: "none", background: "none" }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[90] lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
