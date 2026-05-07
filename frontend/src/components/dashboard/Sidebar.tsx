"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Scan,
  History,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";
import { useSidebar } from "@/hooks/useSidebar";

const navItems = [
  { label: "Dashboard", href: "/dashboard/analyze", icon: Scan },
  { label: "History", href: "/dashboard/history", icon: History },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const { collapsed, toggle } = useSidebar();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  const sidebarContent = (isMobile: boolean) => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
          <Brain size={20} className="text-white" />
        </div>
        {(isMobile || !collapsed) && (
          <span className="text-lg font-bold text-slate-900 dark:text-white truncate">
            NeuroScan
          </span>
        )}
        {isMobile && (
          <button onClick={() => setMobileOpen(false)} className="ml-auto p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} onClick={() => isMobile && setMobileOpen(false)}>
              <div
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl
                  transition-colors duration-150 group relative
                  ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                  }
                `}
              >
                <Icon size={20} className="flex-shrink-0" />
                {(isMobile || !collapsed) && (
                  <span className="text-sm">{item.label}</span>
                )}
                {!isMobile && collapsed && (
                  <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-slate-100 dark:border-slate-800 space-y-1 flex-shrink-0">
        {/* User */}
        <div className="flex items-center gap-3 px-3 py-2.5 mb-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white font-semibold text-xs">
            {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {(isMobile || !collapsed) && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                {session?.user?.name || "User"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {session?.user?.email || ""}
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full
            text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50
            hover:text-slate-900 dark:hover:text-white transition-colors duration-150"
        >
          <LogOut size={20} className="flex-shrink-0" />
          {(isMobile || !collapsed) && (
            <span className="text-sm">Logout</span>
          )}
        </button>

        {!isMobile && (
          <button
            onClick={toggle}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full
              text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50
              hover:text-slate-600 dark:hover:text-slate-300 transition-colors duration-150"
          >
            <ChevronLeft
              size={20}
              className={`flex-shrink-0 transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`}
            />
            {!collapsed && <span className="text-sm">Collapse</span>}
          </button>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} className="text-slate-700 dark:text-slate-300" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-screen w-[260px] z-50 lg:hidden
                bg-white dark:bg-slate-950 shadow-xl flex flex-col"
            >
              {sidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex fixed left-0 top-0 h-screen z-40
          bg-white dark:bg-slate-950
          border-r border-slate-100 dark:border-slate-800
          flex-col transition-all duration-300"
        style={{ width: collapsed ? 72 : 240 }}
      >
        {sidebarContent(false)}
      </aside>
    </>
  );
}
