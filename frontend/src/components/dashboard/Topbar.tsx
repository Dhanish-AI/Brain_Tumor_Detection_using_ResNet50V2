"use client";

import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/stores/themeStore";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/analyze": "Analyze MRI Scan",
  "/dashboard/history": "Analysis History",
  "/dashboard/profile": "Profile",
  "/dashboard/settings": "Settings",
};

export default function Topbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { theme, toggleTheme } = useThemeStore();

  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 h-16 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 w-full">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        <div className="pl-14 sm:pl-16 lg:pl-0">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white truncate">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-800 dark:text-white truncate max-w-[120px]">
                {session?.user?.name || "User"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[120px]">
                {session?.user?.email || ""}
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
