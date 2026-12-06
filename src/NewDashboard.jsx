import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  FolderKanban,
  Info,
  Trash2,
  Database,
  FileSpreadsheet,
  ChevronDown,
  ShieldCheck,
  LogOut,
  Building2,
  Download,
  Upload,
  FileText,
  Eye,
  Edit3,
  LayoutGrid,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

export default function NewDashboard({
  onNewEntry,
  onCompanyLogo,
  onJsonBackup,
  onRestoreJson,
  onExportCsv,
  onExportLogs,
  onReport,
  onLogout,
}) {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("iso_theme_mode") === "dark";
    } catch {
      return false;
    }
  });

  const [activeRegister, setActiveRegister] = useState("SUB");
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("iso_theme_mode", isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const registers = [
    { id: "ALL", name: "All Registers", count: 3 },
    { id: "SUB", name: "Submittals (SUB)", count: 3 },
    { id: "TRN", name: "Transmittals (TRN)", count: 0 },
    { id: "MAR", name: "Material Approval (MAR)", count: 0 },
    { id: "MIR", name: "Material Inspection (MIR)", count: 0 },
    { id: "WIR", name: "Work Inspection (WIR)", count: 0 },
    { id: "RFI", name: "Request for Info (RFI)", count: 0 },
    { id: "SHD", name: "Shop Drawings (SHD)", count: 0 },
    { id: "ABD", name: "As-Built Drawings (ABD)", count: 0 },
    { id: "MST", name: "Method Statements (MST)", count: 0 },
    { id: "ITP", name: "Inspection & Test Plan (ITP)", count: 0 },
    { id: "NCR", name: "Non-Conformance (NCR)", count: 0 },
    { id: "SOR", name: "Site Observation (SOR)", count: 0 },
    { id: "DPR", name: "Daily Progress (DPR)", count: 0 },
    { id: "MOM", name: "Minutes of Meeting (MOM)", count: 0 },
    { id: "TSB", name: "Technical Submittal (TSB)", count: 0 },
    { id: "FCO", name: "Field Change Order (FCO)", count: 0 },
    { id: "HSE", name: "HSE Safety Inspection (HSE)", count: 0 },
    { id: "HOM", name: "Handover & O&M (HOM)", count: 0 },
  ];

  const records = [
    {
      id: "PRJ-2026-CON-Z1-SUB-0001",
      rev: "Rev 0",
      title:
        "Substation Foundation Reinforcement Shop Drawing & Bar Bending Schedule",
      dwg: "DWG-ST-104",
      boq: "BOQ-03.2.1",
      disciplines: ["Civil", "Structure"],
      date: "2026-11-10",
      status: "Approved (Code A)",
      statusType: "approved",
    },
    {
      id: "PRJ-2026-CON-Z2-SUB-0002",
      rev: "Rev 1",
      title:
        "Main LV Switchgear & Distribution Board Technical Submittal",
      dwg: "DWG-EL-209",
      boq: "BOQ-16.1.4",
      disciplines: ["Electrical"],
      date: "2026-11-12",
      status: "Approved as Noted (Code B)",
      statusType: "noted",
    },
    {
      id: "PRJ-2026-CON-Z1-SUB-0003",
      rev: "Rev 0",
      title: "Chilled Water Piping Isometric & Valve Schedule",
      dwg: "DWG-ME-302",
      boq: "BOQ-15.4.0",
      disciplines: ["Mechanical"],
      date: "2026-11-18",
      status: "Under Review",
      statusType: "review",
    },
  ];

  return (
    <div
      style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
      className={`min-h-screen transition-colors duration-200 ${
        isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-[#F3F5F9] text-slate-800"
      }`}
    >
      {/* Top Header */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-md border-b px-3 sm:px-6 h-16 flex items-center justify-between gap-2 ${
          isDark
            ? "bg-slate-900/90 border-slate-800"
            : "bg-white/90 border-slate-200/80"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className={`lg:hidden p-2 rounded-lg border ${
              isDark
                ? "border-slate-700 bg-slate-800 text-slate-200"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
            aria-label="Toggle Registers"
          >
            {mobileNavOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
            MI
          </div>

          <div className="truncate">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-tight truncate">
                mahmood815-webdev
              </h1>
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className={`hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold rounded-md border ${
                  isDark
                    ? "bg-blue-950/80 text-blue-300 border-blue-800/70"
                    : "bg-blue-50 text-blue-700 border-blue-200/70"
                }`}
              >
                PRJ-2026
              </span>
            </div>
            <p
              className={`text-[11px] sm:text-xs truncate ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              ISO 19650 BIM &amp; Construction Document Control System
            </p>
          </div>
        </div>

        <div
          className={`hidden xl:flex items-center gap-3 px-4 py-1.5 rounded-full border text-xs ${
            isDark
              ? "bg-slate-800/80 border-slate-700 text-slate-300"
              : "bg-slate-100/80 border-slate-200/70 text-slate-600"
          }`}
        >
          <span className="font-medium">Sun, Dec 6, 2026</span>
          <span className="opacity-40">|</span>
          <span>Alipur, Pakistan • 23°C Clear</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Daylight / Dark Theme Button */}
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            title={isDark ? "Switch to Daylight Mode" : "Switch to Dark Mode"}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              isDark
                ? "bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25"
                : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/70"
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Daylight</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <span
            className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
              isDark
                ? "bg-emerald-950/60 text-emerald-300 border-emerald-800/60"
                : "bg-emerald-50 text-emerald-700 border-emerald-200/70"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            HSE 0/6
          </span>

          <button
            type="button"
            onClick={onLogout}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
              isDark
                ? "bg-slate-800 border-slate-700 text-slate-300 hover:text-rose-400 hover:border-rose-800/60"
                : "bg-white border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-rose-50"
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Unified Command Navbar */}
      <div
        className={`border-b px-3 sm:px-6 py-3 ${
          isDark
            ? "bg-slate-900 border-slate-800"
            : "bg-white border-slate-200/80"
        }`}
      >
        <div className="max-w-[1920px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto">
            <div
              className={`flex items-center rounded-lg px-3 py-1.5 border flex-1 sm:flex-initial min-w-0 ${
                isDark
                  ? "bg-slate-800 border-slate-700"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <FolderKanban className="w-4 h-4 text-blue-500 mr-2 shrink-0" />
              <select className="bg-transparent text-xs font-semibold truncate focus:outline-none pr-2 w-full sm:w-auto">
                <option>
                  PRJ-2026 — COMMERCIAL HIGH-RISE TOWER &amp; INFRASTRUCTURE
                </option>
              </select>
            </div>

            <div
              className={`inline-flex items-center rounded-lg border p-0.5 ${
                isDark
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-slate-200"
              }`}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 rounded-md transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Project</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium hover:bg-slate-500/10 rounded-md transition"
              >
                <Info className="w-3.5 h-3.5 opacity-70" />
                <span>Info</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-md transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto justify-start xl:justify-end">
            <button
              type="button"
              onClick={onCompanyLogo}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                isDark
                  ? "bg-slate-800 border-slate-700 hover:bg-slate-700/70"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              <span>Company &amp; Logo</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "data" ? null : "data")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-700/70"
                    : "bg-white border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Database className="w-3.5 h-3.5 text-indigo-500" />
                <span>Backup / Restore</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {openMenu === "data" && (
                <div
                  className={`absolute right-0 mt-1.5 w-48 rounded-xl shadow-lg border py-1.5 z-40 ${
                    isDark
                      ? "bg-slate-900 border-slate-700"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onJsonBackup?.();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium hover:bg-blue-500/10 flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-500" /> JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onRestoreJson?.();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium hover:bg-emerald-500/10 flex items-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5 text-emerald-500" /> Restore JSON
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "export" ? null : "export")
                }
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-700/70"
                    : "bg-white border-slate-200 hover:bg-slate-50"
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                <span>Export &amp; Reports</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {openMenu === "export" && (
                <div
                  className={`absolute right-0 mt-1.5 w-48 rounded-xl shadow-lg border py-1.5 z-40 ${
                    isDark
                      ? "bg-slate-900 border-slate-700"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onExportCsv?.();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium hover:bg-emerald-500/10 flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />{" "}
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onExportLogs?.();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium hover:bg-indigo-500/10 flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-500" /> Export
                    Logs JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onReport?.();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium hover:bg-amber-500/10 flex items-center gap-2"
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-500" /> Summary
                    Report
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onNewEntry}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                New {activeRegister === "ALL" ? "Entry" : `${activeRegister} Entry`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Responsive Workspace */}
      <div className="max-w-[1920px] mx-auto px-3 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <aside
          className={`${
            mobileNavOpen ? "block" : "hidden"
          } lg:block lg:col-span-3 rounded-2xl border p-3 h-fit ${
            isDark
              ? "bg-slate-900 border-slate-800"
              : "bg-white border-slate-200/80 shadow-2xs"
          }`}
        >
          <div className="px-2.5 py-1.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-60">
              ISO Registers
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400">
              {registers.length - 1} Types
            </span>
          </div>

          <nav className="mt-1 space-y-1 max-h-[70vh] overflow-y-auto pr-0.5">
            {registers.map((reg) => {
              const active = activeRegister === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => {
                    setActiveRegister(reg.id);
                    setMobileNavOpen(false);
                  }}
                  className={`relative w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                    active
                      ? isDark
                        ? "bg-blue-600/20 text-blue-300 font-semibold"
                        : "bg-blue-50 text-blue-700 font-semibold"
                      : isDark
                      ? "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 bg-blue-600 rounded-r-full" />
                  )}
                  <span className="truncate pr-2 text-left">{reg.name}</span>
                  <span
                    className={`px-2 py-0.5 text-[11px] rounded-full ${
                      active
                        ? "bg-blue-600 text-white"
                        : isDark
                        ? "bg-slate-800 text-slate-400"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {reg.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-9 space-y-5 min-w-0">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              {
                label: "Total Records",
                value: "3",
                icon: LayoutGrid,
                color: "text-blue-500",
                bg: "bg-blue-500/10",
              },
              {
                label: "Approved (Code A / B)",
                value: "2",
                icon: CheckCircle2,
                color: "text-emerald-500",
                bg: "bg-emerald-500/10",
              },
              {
                label: "Under Review",
                value: "1",
                icon: Clock,
                color: "text-amber-500",
                bg: "bg-amber-500/10",
              },
              {
                label: "Action Required (C / D)",
                value: "0",
                icon: AlertCircle,
                color: "text-rose-500",
                bg: "bg-rose-500/10",
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className={`p-4 rounded-2xl border flex items-center justify-between ${
                    isDark
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-slate-200/80 shadow-2xs"
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium opacity-65">{kpi.label}</p>
                    <p className="text-2xl 2xl:text-3xl font-bold mt-1">
                      {kpi.value}
                    </p>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-xl ${kpi.bg} ${kpi.color} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Search & Filter */}
          <div
            className={`p-3.5 rounded-2xl border flex flex-col md:flex-row gap-3 ${
              isDark
                ? "bg-slate-900 border-slate-800"
                : "bg-white border-slate-200/80 shadow-2xs"
            }`}
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 opacity-50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Document ID, Title, Drawing No, BOQ..."
                className={`w-full pl-10 pr-4 py-2 rounded-xl text-xs border focus:outline-none focus:border-blue-500 ${
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500"
                    : "bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400"
                }`}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:border-blue-500 ${
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <option>All Disciplines</option>
                <option>Civil</option>
                <option>Structure</option>
                <option>Electrical</option>
                <option>Mechanical</option>
              </select>
              <select
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border focus:outline-none focus:border-blue-500 ${
                  isDark
                    ? "bg-slate-800 border-slate-700 text-slate-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <option>All Statuses</option>
                <option>Approved (Code A)</option>
                <option>Approved as Noted (Code B)</option>
                <option>Under Review</option>
              </select>
            </div>
          </div>

          {/* Data Table */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark
                ? "bg-slate-900 border-slate-800"
                : "bg-white border-slate-200/80 shadow-2xs"
            }`}
          >
            <div className="px-5 py-3.5 border-b border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-sm font-bold">
                {registers.find((r) => r.id === activeRegister)?.name ||
                  "Register"}
              </h2>
              <span className="text-xs opacity-65">Showing 3 of 3 entries</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`border-b text-[11px] font-semibold uppercase tracking-wider ${
                      isDark
                        ? "bg-slate-800/70 border-slate-800 text-slate-400"
                        : "bg-slate-50 border-slate-200/70 text-slate-500"
                    }`}
                  >
                    <th className="py-3 px-4">Document ID</th>
                    <th className="py-3 px-3">Rev</th>
                    <th className="py-3 px-4">Title &amp; Reference</th>
                    <th className="py-3 px-4">Disciplines</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800 text-xs">
                  {records.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-blue-500/5 transition-colors"
                    >
                      <td
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="py-3.5 px-4 font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap"
                      >
                        {item.id}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="px-2 py-0.5 rounded-md bg-slate-500/10 font-medium"
                        >
                          {item.rev}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 min-w-[240px]">
                        <p className="font-semibold leading-snug">
                          {item.title}
                        </p>
                        <p
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          className="text-[11px] opacity-60 mt-0.5"
                        >
                          Dwg: {item.dwg} • BOQ: {item.boq}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {item.disciplines.map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[11px] font-medium"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap opacity-80">
                        {item.date}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            item.statusType === "approved"
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : item.statusType === "noted"
                              ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                              : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            title="View"
                            className="p-1.5 rounded-lg hover:bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Edit"
                            className="p-1.5 rounded-lg hover:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}