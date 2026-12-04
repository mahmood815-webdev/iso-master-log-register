import React, { useState } from 'react';
import {
  Search, Plus, FolderKanban, Info, Trash2, Database, FileSpreadsheet,
  ChevronDown, ShieldCheck, LogOut, Building2, Download, Upload, FileText,
  Eye, Edit3, LayoutGrid, CheckCircle2, Clock, AlertCircle, Sun
} from 'lucide-react';

export default function ConstructionDashboard() {
  const [activeRegister, setActiveRegister] = useState('SUB');
  const [openMenu, setOpenMenu] = useState(null); // 'data' | 'export' | null

  const registers = [
    { id: 'ALL', name: 'All Registers', count: 3 },
    { id: 'SUB', name: 'Submittals (SUB)', count: 3 },
    { id: 'TRN', name: 'Transmittals (TRN)', count: 0 },
    { id: 'MAR', name: 'Material Approval Request (MAR)', count: 0 },
    { id: 'MIR', name: 'Material Inspection Request (MIR)', count: 0 },
    { id: 'WIR', name: 'Work Inspection Request (WIR)', count: 0 },
    { id: 'RFI', name: 'Request for Information (RFI)', count: 0 },
    { id: 'SHD', name: 'Shop Drawings (SHD)', count: 0 },
    { id: 'ABD', name: 'As-Built Drawings (ABD)', count: 0 },
    { id: 'MST', name: 'Method Statements (MST)', count: 0 },
    { id: 'ITP', name: 'Inspection & Test Plan (ITP)', count: 0 },
  ];

  const records = [
    {
      id: 'PRJ-2026-CON-Z1-SUB-0001',
      rev: 'Rev 0',
      title: 'Substation Foundation Reinforcement Shop Drawing & Bar Bending Schedule',
      dwg: 'DWG-ST-104',
      boq: 'BOQ-03.2.1',
      disciplines: ['Civil', 'Structure'],
      date: '2026-11-10',
      status: 'Approved (Code A)',
      statusType: 'approved',
    },
    {
      id: 'PRJ-2026-CON-Z2-SUB-0002',
      rev: 'Rev 1',
      title: 'Main LV Switchgear & Distribution Board Technical Submittal',
      dwg: 'DWG-EL-209',
      boq: 'BOQ-16.1.4',
      disciplines: ['Electrical'],
      date: '2026-11-12',
      status: 'Approved as Noted (Code B)',
      statusType: 'noted',
    },
    {
      id: 'PRJ-2026-CON-Z1-SUB-0003',
      rev: 'Rev 0',
      title: 'Chilled Water Piping Isometric & Valve Schedule',
      dwg: 'DWG-ME-302',
      boq: 'BOQ-15.4.0',
      disciplines: ['Mechanical'],
      date: '2026-11-18',
      status: 'Under Review',
      statusType: 'review',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F5F9] text-slate-800 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* 1. TOP APPLICATION HEADER (Windows 11 Mica Style) */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-6 h-16 flex items-center justify-between">
        {/* Brand & Subtitle */}
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
            MI
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900">
                mahmood815-webdev
              </h1>
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/70 rounded-md font-mono">
                PRJ-2026
              </span>
            </div>
            <p className="text-xs text-slate-500">
              ISO 19650 BIM &amp; Construction Document Control System
            </p>
          </div>
        </div>

        {/* Center Info Pills (Time & Weather) */}
        <div className="hidden xl:flex items-center gap-3 bg-slate-100/80 px-4 py-1.5 rounded-full border border-slate-200/60 text-xs">
          <span className="font-medium text-slate-700">06:26 PM • Sat, Nov 28, 2026</span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5 text-slate-600">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            24°C Clear • Plot 402, CBD
          </span>
        </div>

        {/* Right User & Safety Controls */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 text-emerald-700 border border-emerald-200/70 text-xs font-semibold transition">
            <ShieldCheck className="w-4 h-4" />
            <span>HSE 0/6</span>
          </button>

          <div className="h-5 w-[1px] bg-slate-200" />

          <div className="flex items-center gap-2.5 pl-1">
            <span className="hidden sm:inline text-xs font-medium text-slate-600">
              mahmood815@gmail.com
            </span>
            <button
              title="Logout"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200/80 bg-white transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. UNIFIED COMMAND NAVBAR (All scattered buttons organized cleanly here) */}
      <div className="bg-white border-b border-slate-200/80 px-6 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Left: Project Selector & Project Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-slate-50 border border-slate-200/90 rounded-lg px-3 py-1.5 shadow-inner">
              <FolderKanban className="w-4 h-4 text-blue-600 mr-2 shrink-0" />
              <select className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none pr-4 cursor-pointer">
                <option>PRJ-2026 — COMMERCIAL HIGH-RISE TOWER &amp; INFRASTRUCTURE</option>
              </select>
            </div>

            {/* Segmented Project Control Group */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-2xs">
              <button className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-md transition">
                <Plus className="w-3.5 h-3.5 text-blue-600" />
                New Project
              </button>
              <button className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-md transition">
                <Info className="w-3.5 h-3.5 text-slate-500" />
                Info
              </button>
              <button className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-md transition">
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          </div>

          {/* Right: Consolidated Dropdown Menus & Primary CTA */}
          <div className="flex items-center gap-2.5">
            {/* Company & Logo Button */}
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition">
              <Building2 className="w-3.5 h-3.5 text-slate-500" />
              <span>Company &amp; Logo</span>
            </button>

            {/* Dropdown 1: Data & Backup (JSON Backup / Restore) */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'data' ? null : 'data')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition"
              >
                <Database className="w-3.5 h-3.5 text-indigo-600" />
                <span>Backup &amp; Restore</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {openMenu === 'data' && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-slate-200/90 py-1.5 z-40">
                  <button className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <Download className="w-3.5 h-3.5 text-blue-600" /> JSON Backup
                  </button>
                  <button className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5 text-emerald-600" /> Restore JSON
                  </button>
                </div>
              )}
            </div>

            {/* Dropdown 2: Export & Reports (CSV / Logs JSON / Report) */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'export' ? null : 'export')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Export &amp; Reports</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {openMenu === 'export' && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-slate-200/90 py-1.5 z-40">
                  <button className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" /> Export CSV
                  </button>
                  <button className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <Download className="w-3.5 h-3.5 text-indigo-600" /> Export Logs JSON
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-amber-600" /> Generate PDF Report
                  </button>
                </div>
              )}
            </div>

            {/* Primary CTA Button */}
            <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-600/20 transition cursor-pointer">
              <Plus className="w-4 h-4" />
              <span>New {activeRegister === 'ALL' ? 'Entry' : `${activeRegister} Entry`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. MAIN WORKSPACE AREA */}
      <div className="max-w-[1600px] mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT SIDEBAR: ISO REGISTERS NAVIGATION (Windows 11 Navigation Pane Style) */}
        <aside className="lg:col-span-3 xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-3 shadow-2xs h-fit">
          <div className="px-3 py-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              ISO Registers
            </span>
            <span className="text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
              3
            </span>
          </div>

          <nav className="mt-1 space-y-1">
            {registers.map((reg) => {
              const isActive = activeRegister === reg.id;
              return (
                <button
                  key={reg.id}
                  onClick={() => setActiveRegister(reg.id)}
                  className={`relative w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50/90 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {/* Windows 11 Left Active Pill Indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 bg-blue-600 rounded-r-full" />
                  )}
                  <span className="truncate pr-2 text-left">{reg.name}</span>
                  <span
                    className={`px-2 py-0.5 text-[11px] rounded-full ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {reg.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* RIGHT CONTENT AREA: KPIs, FILTERS & DATA TABLE */}
        <main className="lg:col-span-9 xl:col-span-10 space-y-5">
          
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Total Records</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <LayoutGrid className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Approved (Code A / B)</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">2</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Under Review</p>
                <p className="text-2xl font-bold text-amber-600 mt-1">1</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Action Required (C / D)</p>
                <p className="text-2xl font-bold text-rose-600 mt-1">0</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Document ID, Title, Drawing No, BOQ..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition"
              />
            </div>

            <div className="flex items-center gap-3">
              <select className="px-3.5 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500">
                <option>All Disciplines</option>
                <option>Civil</option>
                <option>Structure</option>
                <option>Electrical</option>
                <option>Mechanical</option>
              </select>

              <select className="px-3.5 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500">
                <option>All Statuses</option>
                <option>Approved (Code A)</option>
                <option>Approved as Noted (Code B)</option>
                <option>Under Review</option>
              </select>
            </div>
          </div>

          {/* Enterprise Data Table Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800">
                Submittals (SUB) Register
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                Showing 3 of 3 entries
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5">Document ID</th>
                    <th className="py-3 px-3">Rev</th>
                    <th className="py-3 px-4">Title &amp; Reference</th>
                    <th className="py-3 px-4">Disciplines</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {records.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-blue-50/30 transition-colors group"
                    >
                      <td className="py-3.5 px-5 font-mono font-semibold text-blue-700 whitespace-nowrap">
                        {item.id}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono font-medium">
                          {item.rev}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 max-w-md">
                        <p className="font-semibold text-slate-800 leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                          Dwg: {item.dwg} • BOQ: {item.boq}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {item.disciplines.map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-[11px] font-medium"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            item.statusType === 'approved'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                              : item.statusType === 'noted'
                              ? 'bg-sky-50 text-sky-700 border border-sky-200/70'
                              : 'bg-amber-50 text-amber-700 border border-amber-200/70'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            title="View"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            title="Edit"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            title="Delete"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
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