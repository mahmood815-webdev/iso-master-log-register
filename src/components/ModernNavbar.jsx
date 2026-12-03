import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Plus,
  Download,
  Upload,
  FileSpreadsheet,
  ShieldCheck,
} from "lucide-react";

export default function ModernNavbar({
  projectTitle = "ISO Master Log Register",
  onToggleSidebar,
  onNewEntry,
  onExportExcel,
  onImportBackup,
}) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("iso_theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("iso_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("iso_theme", "light");
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl transition-colors">
      <div className="max-w-[1800px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* بائیں طرف: Mobile Menu بٹن + لوگو + ٹائٹل */}
        <div className="flex items-center gap-2.5 min-w-0">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800
                         text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>

          <div className="truncate">
            <h1 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-white truncate">
              {projectTitle}
            </h1>
            <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
              ISO 9001 / 45001 Document Control & Submittal System
            </p>
          </div>
        </div>

        {/* دائیں طرف: Action بٹن + Dark/Light Mode Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onNewEntry && (
            <button
              type="button"
              onClick={onNewEntry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
                         bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add New</span>
            </button>
          )}

          {onExportExcel && (
            <button
              type="button"
              onClick={onExportExcel}
              title="Export Excel"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium
                         border border-slate-200 dark:border-slate-700
                         bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200
                         hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span className="hidden md:inline">Export</span>
            </button>
          )}

          {onImportBackup && (
            <button
              type="button"
              onClick={onImportBackup}
              title="Import Backup"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium
                         border border-slate-200 dark:border-slate-700
                         bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200
                         hover:bg-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden md:inline">Backup</span>
            </button>
          )}

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle Dark or Light Mode"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700
                       bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-amber-300
                       hover:scale-105 transition cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}