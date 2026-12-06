import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Plus, Info, Trash2, Building2, Database, 
  Download, Search, MapPin, Calendar, ShieldCheck, LogOut,
  FileText, CheckCircle2, Clock, AlertCircle
} from 'lucide-react';

export default function App() {
  // 1. تھیم (Dark/Light Mode) اسٹیٹ
  const [darkMode, setDarkMode] = useState(false);

  // 2. لوکیشن اور موسم کی اسٹیٹ (Location Update بٹن کے لیے)
  const [location, setLocation] = useState("Alipur, Pakistan • 23°C Clear");
  const [isEditingLocation, setIsEditingLocation] = useState(false);

  // 3. پروجیکٹس کا ڈیٹا (New Project اور Delete کے لیے)
  const [projects, setProjects] = useState([
    { id: 'PRJ-2026', name: 'COMMERCIAL HIGH-RISE TOWER & INFRASTRUCTURE', client: 'Alipur Developers', location: 'Alipur, Punjab' }
  ]);
  const [selectedProjectId, setSelectedProjectId] = useState('PRJ-2026');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProjCode, setNewProjCode] = useState('');
  const [newProjName, setNewProjName] = useState('');

  // 4. رجسٹرز اور انٹریز (آپ کا پرانا کنٹینٹ)
  const [activeRegister, setActiveRegister] = useState('SUB');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);

  const [entries, setEntries] = useState([
    {
      id: 'PRJ-2026-CON-Z1-SUB-0001',
      register: 'SUB',
      rev: 'Rev 0',
      title: 'Substation Foundation Reinforcement Shop Drawing & Bar Bending Schedule',
      ref: 'Dwg: DWG-ST-104 • BOQ: BOQ-03.2.1',
      discipline: 'Civil / Structure',
      date: '2026-11-10',
      status: 'Approved (Code A)'
    },
    {
      id: 'PRJ-2026-CON-Z1-SUB-0002',
      register: 'SUB',
      rev: 'Rev 1',
      title: 'Main LV Switchgear & Distribution Board Technical Submittal',
      ref: 'Dwg: DWG-EL-201 • BOQ: BOQ-05.1.4',
      discipline: 'Electrical / MEP',
      date: '2026-11-15',
      status: 'Approved (Code B)'
    },
    {
      id: 'PRJ-2026-CON-Z1-SUB-0003',
      register: 'SUB',
      rev: 'Rev 0',
      title: 'Chilled Water Piping Isometric & Valve Schedule',
      ref: 'Dwg: DWG-HV-305 • BOQ: BOQ-06.4.2',
      discipline: 'Mechanical / HVAC',
      date: '2026-12-01',
      status: 'Under Review'
    }
  ]);

  // نئی انٹری کے لیے اسٹیٹس
  const [entryTitle, setEntryTitle] = useState('');
  const [entryRef, setEntryRef] = useState('');
  const [entryDiscipline, setEntryDiscipline] = useState('Civil / Structure');
  const [entryStatus, setEntryStatus] = useState('Under Review');

  const registersList = [
    { code: 'ALL', name: 'All Registers' },
    { code: 'SUB', name: 'Submittals (SUB)' },
    { code: 'TRN', name: 'Transmittals (TRN)' },
    { code: 'MAR', name: 'Material Approval (MAR)' },
    { code: 'MIR', name: 'Material Inspection (MIR)' },
    { code: 'WIR', name: 'Work Inspection (WIR)' },
    { code: 'RFI', name: 'Request for Info (RFI)' },
    { code: 'SHD', name: 'Shop Drawings (SHD)' },
    { code: 'ABD', name: 'As-Built Drawings (ABD)' },
    { code: 'MST', name: 'Method Statements (MST)' },
  ];

  // --- فنکشنز (جو پہلے کام نہیں کر رہے تھے) ---

  // نیا پروجیکٹ شامل کرنے کا فنکشن
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProjCode || !newProjName) return;
    const newProj = { id: newProjCode.toUpperCase(), name: newProjName.toUpperCase() };
    setProjects([...projects, newProj]);
    setSelectedProjectId(newProj.id);
    setNewProjCode('');
    setNewProjName('');
    setShowNewProjectModal(false);
  };

  // پروجیکٹ ڈیلیٹ کرنے کا فنکشن
  const handleDeleteProject = () => {
    if (projects.length <= 1) {
      alert("کم از کم ایک پروجیکٹ کا ہونا ضروری ہے۔");
      return;
    }
    if (window.confirm("کیا آپ واقعی یہ پروجیکٹ ڈیلیٹ کرنا چاہتے ہیں؟")) {
      const updated = projects.filter(p => p.id !== selectedProjectId);
      setProjects(updated);
      setSelectedProjectId(updated[0].id);
    }
  };

  // نئی انٹری (Submittal/Document) شامل کرنے کا فنکشن
  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!entryTitle) return;
    const regCode = activeRegister === 'ALL' ? 'SUB' : activeRegister;
    const count = entries.filter(item => item.register === regCode).length + 1;
    const newDocId = `${selectedProjectId}-CON-Z1-${regCode}-${String(count).padStart(4, '0')}`;
    
    const newItem = {
      id: newDocId,
      register: regCode,
      rev: 'Rev 0',
      title: entryTitle,
      ref: entryRef || 'Dwg: N/A • BOQ: N/A',
      discipline: entryDiscipline,
      date: new Date().toISOString().split('T')[0],
      status: entryStatus
    };

    setEntries([newItem, ...entries]);
    setEntryTitle('');
    setEntryRef('');
    setShowNewEntryModal(false);
  };

  // فلٹر شدہ انٹریز
  const filteredEntries = entries.filter(item => {
    const matchesReg = activeRegister === 'ALL' || item.register === activeRegister;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesReg && matchesSearch && matchesStatus;
  });

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      {/* 1. جدید نیو بار (Updated Navbar) */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${darkMode ? 'bg-slate-900/90 border-slate-700' : 'bg-white/90 border-slate-200 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* برانڈ لوگو اور نام */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shadow-md">
              M!
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight">mahmood815-webdev</h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                  {selectedProjectId}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">ISO 19650 BIM & Construction Document Control System</p>
            </div>
          </div>

          {/* درمیان میں تاریخ اور قابلِ تدوین لوکیشن (Working Location Button) */}
          <div className={`flex items-center gap-3 px-3 py-1.5 rounded-full text-xs border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            
            {isEditingLocation ? (
              <div className="flex items-center gap-1">
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  className="px-2 py-0.5 text-xs rounded border bg-white text-slate-900 focus:outline-none"
                />
                <button 
                  onClick={() => setIsEditingLocation(false)}
                  className="px-2 py-0.5 bg-blue-600 text-white rounded text-xs font-medium"
                >
                  Save
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsEditingLocation(true)}
                title="Click to update location"
                className="flex items-center gap-1 hover:text-blue-500 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>{location}</span>
              </button>
            )}
          </div>

          {/* دائیں طرف کے بٹنز (Dark/Light Mode, HSE, Logout) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                darkMode ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button 
              onClick={() => alert("HSE Status: 0 Lost Time Injuries | 6 Safe Days")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              HSE 0/6
            </button>

            <button 
              onClick={() => alert("Logged out safely!")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                darkMode ? 'border-slate-700 hover:bg-rose-900/30 hover:text-rose-400' : 'border-slate-200 hover:bg-rose-50 hover:text-rose-600'
              }`}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* سیکنڈری ایکشن بار (Project Selector & Working Buttons) */}
        <div className={`border-t px-4 py-2.5 ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50/80 border-slate-200'}`}>
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select 
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border focus:outline-none ${
                  darkMode ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'
                }`}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.id} — {p.name}</option>
                ))}
              </select>

              <button 
                onClick={() => setShowNewProjectModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:border-blue-500 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-blue-600" /> New Project
              </button>

              <button 
                onClick={() => alert(`Project ID: ${selectedProjectId}\nStandard: ISO 19650-2\nStatus: Active`)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:border-blue-500 transition-colors cursor-pointer"
              >
                <Info className="w-3.5 h-3.5 text-slate-500" /> Info
              </button>

              <button 
                onClick={handleDeleteProject}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button 
                onClick={() => alert("Company Profile: mahmood815-webdev Engineering & Document Control")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 hover:bg-slate-200/50 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Building2 className="w-3.5 h-3.5" /> Company & Logo
              </button>

              <button 
                onClick={() => setShowNewEntryModal(true)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> New {activeRegister === 'ALL' ? 'SUB' : activeRegister} Entry
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. مین ڈیش بورڈ باڈی */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* بائیں طرف: ISO Registers سائیڈ بار */}
        <aside className={`lg:col-span-3 rounded-xl border p-4 h-fit ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">ISO Registers</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">19 Types</span>
          </div>
          <ul className="space-y-1">
            {registersList.map(reg => {
              const count = reg.code === 'ALL' ? entries.length : entries.filter(e => e.register === reg.code).length;
              const isActive = activeRegister === reg.code;
              return (
                <li key={reg.code}>
                  <button
                    onClick={() => setActiveRegister(reg.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'hover:bg-slate-100 dark:hover:bg-slate-700/60'
                    }`}
                  >
                    <span>{reg.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] ${
                      isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* دائیں طرف: کارڈز اور ٹیبل */}
        <section className="lg:col-span-9 space-y-6">
          
          {/* اسٹیٹس کارڈز */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-xs text-slate-500">Total Records</p>
              <p className="text-2xl font-bold mt-1">{entries.length}</p>
            </div>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-xs text-emerald-600 font-medium">Approved (Code A / B)</p>
              <p className="text-2xl font-bold mt-1">{entries.filter(e => e.status.includes('Approved')).length}</p>
            </div>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-xs text-amber-500 font-medium">Under Review</p>
              <p className="text-2xl font-bold mt-1">{entries.filter(e => e.status === 'Under Review').length}</p>
            </div>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-xs text-rose-500 font-medium">Action Required (C / D)</p>
              <p className="text-2xl font-bold mt-1">{entries.filter(e => e.status.includes('Action')).length}</p>
            </div>
          </div>

          {/* سرچ اور فلٹر بار */}
          <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text"
                placeholder="Search Document ID, Title, Drawing No, BOQ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-3 py-1.5 rounded-lg text-xs border focus:outline-none focus:border-blue-500 ${
                  darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`px-3 py-1.5 rounded-lg text-xs border focus:outline-none ${
                darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <option value="All">All Statuses</option>
              <option value="Approved (Code A)">Approved (Code A)</option>
              <option value="Approved (Code B)">Approved (Code B)</option>
              <option value="Under Review">Under Review</option>
              <option value="Action Required (Code C)">Action Required (Code C)</option>
            </select>
          </div>

          {/* ڈیٹا ٹیبل */}
          <div className={`rounded-xl border overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h2 className="font-bold text-sm">
                {registersList.find(r => r.code === activeRegister)?.name}
              </h2>
              <span className="text-xs text-slate-500">Showing {filteredEntries.length} entries</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-[11px] uppercase border-b ${darkMode ? 'bg-slate-900/50 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                    <th className="py-3 px-4">Document ID</th>
                    <th className="py-3 px-4">Rev</th>
                    <th className="py-3 px-4">Title & Reference</th>
                    <th className="py-3 px-4">Discipline</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-xs">
                  {filteredEntries.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-8 text-center text-slate-500">
                        اس رجسٹر میں فی الحال کوئی ریکارڈ موجود نہیں ہے۔ اوپر "+ New Entry" بٹن سے شامل کریں۔
                      </td>
                    </tr>
                  ) : (
                    filteredEntries.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/40 transition-colors">
                        <td className="py-3 px-4 font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap">{item.id}</td>
                        <td className="py-3 px-4 whitespace-nowrap">{item.rev}</td>
                        <td className="py-3 px-4">
                          <p className="font-semibold">{item.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{item.ref}</p>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">{item.discipline}</td>
                        <td className="py-3 px-4 whitespace-nowrap">{item.date}</td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                            item.status.includes('Approved') 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                              : item.status === 'Under Review'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                              : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* 3. واپس لایا گیا مکمل فوٹر (Restored Footer) */}
      <footer className={`mt-auto border-t py-4 px-4 text-xs ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-200">ISO Master Log Register</span>
            <span>•</span>
            <span>Compliant with ISO 19650 BIM Information Management</span>
          </div>
          <div>
            Developed by <span className="font-semibold text-blue-600 dark:text-blue-400">mahmood815-webdev</span> © {new Date().getFullYear()} All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* --- Modals (نیا پروجیکٹ اور نئی انٹری کے پاپ اپ فارمز) --- */}
      
      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-xl p-6 shadow-xl ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
            <h3 className="text-lg font-bold mb-4">Create New Project</h3>
            <form onSubmit={handleAddProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium mb-1">Project Code (e.g., PRJ-2027)</label>
                <input 
                  type="text" required value={newProjCode} onChange={(e) => setNewProjCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Project Title</label>
                <input 
                  type="text" required value={newProjName} onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNewProjectModal(false)} className="px-4 py-2 rounded-lg border dark:border-slate-600">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Entry Modal */}
      {showNewEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-xl p-6 shadow-xl ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
            <h3 className="text-lg font-bold mb-4">Add New Document Entry</h3>
            <form onSubmit={handleAddEntry} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium mb-1">Document Title</label>
                <input 
                  type="text" required value={entryTitle} onChange={(e) => setEntryTitle(e.target.value)}
                  placeholder="e.g., Foundation Concrete Mix Design"
                  className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Drawing / BOQ Reference</label>
                <input 
                  type="text" value={entryRef} onChange={(e) => setEntryRef(e.target.value)}
                  placeholder="e.g., Dwg: ST-101 • BOQ: 02.1"
                  className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium mb-1">Discipline</label>
                  <select value={entryDiscipline} onChange={(e) => setEntryDiscipline(e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700">
                    <option>Civil / Structure</option>
                    <option>Architecture</option>
                    <option>Mechanical / HVAC</option>
                    <option>Electrical / MEP</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">Status</label>
                  <select value={entryStatus} onChange={(e) => setEntryStatus(e.target.value)} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700">
                    <option>Under Review</option>
                    <option>Approved (Code A)</option>
                    <option>Approved (Code B)</option>
                    <option>Action Required (Code C)</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNewEntryModal(false)} className="px-4 py-2 rounded-lg border dark:border-slate-600">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">Add Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}