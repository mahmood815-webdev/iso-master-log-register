import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Plus, Info, Trash2, Building2, Search, MapPin, 
  Calendar, ShieldCheck, LogOut, ExternalLink, Edit3, X, FolderPlus, Layers
} from 'lucide-react';

// تمام 19 معیاری ISO 19650 رجسٹرز کی ابتدائی فہرست
const DEFAULT_REGISTERS = [
  { code: 'ALL', name: 'All Registers (Master Log)' },
  { code: 'SUB', name: 'Submittals (SUB)' },
  { code: 'TRN', name: 'Transmittals (TRN)' },
  { code: 'MAR', name: 'Material Approval (MAR)' },
  { code: 'MIR', name: 'Material Inspection (MIR)' },
  { code: 'WIR', name: 'Work Inspection (WIR)' },
  { code: 'RFI', name: 'Request for Info (RFI)' },
  { code: 'SHD', name: 'Shop Drawings (SHD)' },
  { code: 'ABD', name: 'As-Built Drawings (ABD)' },
  { code: 'MST', name: 'Method Statements (MST)' },
  { code: 'ITP', name: 'Inspection & Test Plan (ITP)' },
  { code: 'NCR', name: 'Non-Conformance Report (NCR)' },
  { code: 'SOR', name: 'Site Observation Report (SOR)' },
  { code: 'DPR', name: 'Daily Progress Report (DPR)' },
  { code: 'MOM', name: 'Minutes of Meeting (MOM)' },
  { code: 'COR', name: 'Letters & Correspondence (COR)' },
  { code: 'VO',  name: 'Variation Orders (VO)' },
  { code: 'IPC', name: 'Interim Payment Cert. (IPC)' },
  { code: 'HSE', name: 'HSE Safety Reports (HSE)' },
  { code: 'SNAG', name: 'Snag & Handover List (SNAG)' }
];

const INITIAL_ENTRIES = [
  {
    id: 'PRJ-2026-CON-Z1-SUB-0001',
    projectId: 'PRJ-2026',
    register: 'SUB',
    rev: 'Rev 0',
    title: 'Substation Foundation Reinforcement Shop Drawing & Bar Bending Schedule',
    dwgNo: 'DWG-ST-104',
    boqNo: 'BOQ-03.2.1',
    discipline: 'Civil / Structure',
    date: '2026-11-10',
    status: 'Approved (Code A)',
    link: 'https://drive.google.com'
  },
  {
    id: 'PRJ-2026-CON-Z1-SUB-0002',
    projectId: 'PRJ-2026',
    register: 'SUB',
    rev: 'Rev 1',
    title: 'Main LV Switchgear & Distribution Board Technical Submittal',
    dwgNo: 'DWG-EL-201',
    boqNo: 'BOQ-05.1.4',
    discipline: 'Electrical / MEP',
    date: '2026-11-15',
    status: 'Approved (Code B)',
    link: ''
  },
  {
    id: 'PRJ-2026-CON-Z1-SUB-0003',
    projectId: 'PRJ-2026',
    register: 'SUB',
    rev: 'Rev 0',
    title: 'Chilled Water Piping Isometric & Valve Schedule',
    dwgNo: 'DWG-HV-305',
    boqNo: 'BOQ-06.4.2',
    discipline: 'Mechanical / HVAC',
    date: '2026-12-01',
    status: 'Under Review',
    link: ''
  }
];

export default function App() {
  // تھیم اور لوکیشن
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState("Alipur, Pakistan • 23°C Clear");
  const [isEditingLocation, setIsEditingLocation] = useState(false);

  // پروجیکٹس (LocalStorage میں محفوظ)
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('iso_projects');
    return saved ? JSON.parse(saved) : [
      { 
        id: 'PRJ-2026', 
        name: 'COMMERCIAL HIGH-RISE TOWER & INFRASTRUCTURE', 
        client: 'Alipur Commercial Developers', 
        consultant: 'NESPAK / Associated Consultants',
        contractor: 'mahmood815-webdev Construction & BIM',
        location: 'Alipur, Muzaffargarh, Punjab',
        startDate: '2026-01-15'
      }
    ];
  });
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || 'PRJ-2026');

  // کسٹم رجسٹرز (LocalStorage میں محفوظ تاکہ نیا رجسٹر ایڈ یا ریموو ہو سکے)
  const [registers, setRegisters] = useState(() => {
    const saved = localStorage.getItem('iso_registers');
    return saved ? JSON.parse(saved) : DEFAULT_REGISTERS;
  });
  const [activeRegister, setActiveRegister] = useState('SUB');

  // ریکارڈز / انٹریز (LocalStorage میں محفوظ)
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('iso_entries');
    return saved ? JSON.parse(saved) : INITIAL_ENTRIES;
  });

  // سرچ اور فلٹر اسٹیٹس
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [disciplineFilter, setDisciplineFilter] = useState('All');

  // پاپ اپ (Modals) اسٹیٹس
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showProjectInfoModal, setShowProjectInfoModal] = useState(false);
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);
  const [showManageRegistersModal, setShowManageRegistersModal] = useState(false);

  // نیا پروجیکٹ فارم اسٹیٹس
  const [newProj, setNewProj] = useState({ id: '', name: '', client: '', consultant: '', contractor: '', location: '' });

  // نئی انٹری فارم اسٹیٹس (پہلے کی طرح مکمل فیلڈز اور لنک کے ساتھ)
  const [entryForm, setEntryForm] = useState({
    register: 'SUB',
    rev: 'Rev 0',
    title: '',
    dwgNo: '',
    boqNo: '',
    discipline: 'Civil / Structure',
    status: 'Under Review',
    link: ''
  });

  // نیا رجسٹر ایڈ کرنے کے لیے اسٹیٹس
  const [newRegCode, setNewRegCode] = useState('');
  const [newRegName, setNewRegName] = useState('');

  // ڈیٹا کو براؤزر میں مستقل محفوظ رکھنے کے لیے
  useEffect(() => { localStorage.setItem('iso_projects', JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem('iso_registers', JSON.stringify(registers)); }, [registers]);
  useEffect(() => { localStorage.setItem('iso_entries', JSON.stringify(entries)); }, [entries]);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  // نیا پروجیکٹ محفوظ کریں
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProj.id || !newProj.name) return;
    const formatted = { ...newProj, id: newProj.id.toUpperCase(), name: newProj.name.toUpperCase(), startDate: new Date().toISOString().split('T')[0] };
    setProjects([...projects, formatted]);
    setSelectedProjectId(formatted.id);
    setNewProj({ id: '', name: '', client: '', consultant: '', contractor: '', location: '' });
    setShowNewProjectModal(false);
  };

  // پروجیکٹ ڈیلیٹ کریں
  const handleDeleteProject = () => {
    if (projects.length <= 1) return alert("کم از کم ایک پروجیکٹ کا ہونا ضروری ہے۔");
    if (window.confirm(`کیا آپ واقعی پروجیکٹ ${selectedProjectId} ڈیلیٹ کرنا چاہتے ہیں؟`)) {
      const updated = projects.filter(p => p.id !== selectedProjectId);
      setProjects(updated);
      setSelectedProjectId(updated[0].id);
    }
  };

  // نئی انٹری محفوظ کریں
  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!entryForm.title) return;
    const regCode = entryForm.register === 'ALL' ? 'SUB' : entryForm.register;
    const count = entries.filter(item => item.projectId === selectedProjectId && item.register === regCode).length + 1;
    const newDocId = `${selectedProjectId}-CON-Z1-${regCode}-${String(count).padStart(4, '0')}`;

    const newItem = {
      id: newDocId,
      projectId: selectedProjectId,
      register: regCode,
      rev: entryForm.rev || 'Rev 0',
      title: entryForm.title,
      dwgNo: entryForm.dwgNo || 'N/A',
      boqNo: entryForm.boqNo || 'N/A',
      discipline: entryForm.discipline,
      date: new Date().toISOString().split('T')[0],
      status: entryForm.status,
      link: entryForm.link
    };

    setEntries([newItem, ...entries]);
    setEntryForm({ register: activeRegister === 'ALL' ? 'SUB' : activeRegister, rev: 'Rev 0', title: '', dwgNo: '', boqNo: '', discipline: 'Civil / Structure', status: 'Under Review', link: '' });
    setShowNewEntryModal(false);
  };

  // انٹری ڈیلیٹ کریں
  const handleDeleteEntry = (id) => {
    if (window.confirm("کیا آپ واقعی یہ ریکارڈ ختم کرنا چاہتے ہیں؟")) {
      setEntries(entries.filter(item => item.id !== id));
    }
  };

  // نیا رجسٹر ایڈ کریں
  const handleAddRegister = (e) => {
    e.preventDefault();
    if (!newRegCode || !newRegName) return;
    const code = newRegCode.toUpperCase().trim();
    if (registers.some(r => r.code === code)) return alert("یہ رجسٹر کوڈ پہلے سے موجود ہے۔");
    setRegisters([...registers, { code, name: `${newRegName.trim()} (${code})` }]);
    setNewRegCode('');
    setNewRegName('');
  };

  // رجسٹر ریموو کریں
  const handleRemoveRegister = (code) => {
    if (code === 'ALL' || code === 'SUB') return alert("بنیادی رجسٹر (ALL / SUB) ڈیلیٹ نہیں کیے جا سکتے۔");
    setRegisters(registers.filter(r => r.code !== code));
    if (activeRegister === code) setActiveRegister('ALL');
  };

  // ایڈوانس سرچ اور فلٹر لاجک (ID, Title, Drawing No, BOQ No, Discipline سب کو سرچ کرے گا)
  const filteredEntries = entries.filter(item => {
    if (item.projectId !== selectedProjectId) return false;
    const matchesReg = activeRegister === 'ALL' || item.register === activeRegister;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      (item.dwgNo && item.dwgNo.toLowerCase().includes(q)) ||
      (item.boqNo && item.boqNo.toLowerCase().includes(q)) ||
      item.discipline.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const matchesDisc = disciplineFilter === 'All' || item.discipline === disciplineFilter;
    return matchesReg && matchesSearch && matchesStatus && matchesDisc;
  });

  const projectEntries = entries.filter(e => e.projectId === selectedProjectId);

  return (
    <div className={`min-h-screen flex flex-col text-xs transition-colors duration-200 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      {/* کمپیکٹ نیو بار (Compact Navbar - No Extra Spaces) */}
      <header className={`sticky top-0 z-30 border-b ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="max-w-[1440px] mx-auto px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          
          {/* برانڈ */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">M!</div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm">mahmood815-webdev</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300 font-semibold text-[11px]">
                  {selectedProjectId}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none">ISO 19650 BIM & Construction Document Control System</p>
            </div>
          </div>

          {/* تاریخ اور لوکیشن */}
          <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full border text-[11px] ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <span className="flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="opacity-30">|</span>
            {isEditingLocation ? (
              <div className="flex items-center gap-1">
                <input 
                  type="text" value={location} onChange={(e) => setLocation(e.target.value)}
                  className="px-1.5 py-0.5 rounded border bg-white text-slate-900 text-[11px] w-40"
                />
                <button onClick={() => setIsEditingLocation(false)} className="px-2 py-0.5 bg-blue-600 text-white rounded">Save</button>
              </div>
            ) : (
              <button onClick={() => setIsEditingLocation(true)} className="flex items-center gap-1 hover:text-blue-500 cursor-pointer" title="کلک کر کے لوکیشن تبدیل کریں">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>{location}</span>
              </button>
            )}
          </div>

          {/* دائیں بٹنز */}
          <div className="flex items-center gap-1.5">
            <button onClick={() => setDarkMode(!darkMode)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
            <button onClick={() => alert("HSE Status: 0 Lost Time Injuries | 6 Safe Days")} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800 cursor-pointer">
              <ShieldCheck className="w-3.5 h-3.5" /> HSE 0/6
            </button>
            <button onClick={() => alert("Session Saved & Logged Out")} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${darkMode ? 'border-slate-700 hover:bg-rose-950 hover:text-rose-400' : 'border-slate-200 hover:bg-rose-50 hover:text-rose-600'}`}>
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* پروجیکٹ کنٹرول بار (Compact Action Bar) */}
        <div className={`border-t px-3 py-1.5 ${darkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <select 
                value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border focus:outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300'}`}
              >
                {projects.map(p => <option key={p.id} value={p.id}>{p.id} — {p.name}</option>)}
              </select>

              <button onClick={() => setShowNewProjectModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-blue-500' : 'bg-white border-slate-300 hover:border-blue-500'}`}>
                <Plus className="w-3.5 h-3.5 text-blue-500" /> New Project
              </button>

              {/* مکمل Info بٹن */}
              <button onClick={() => setShowProjectInfoModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-blue-500' : 'bg-white border-slate-300 hover:border-blue-500'}`}>
                <Info className="w-3.5 h-3.5 text-sky-500" /> Info
              </button>

              <button onClick={handleDeleteProject} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium text-rose-500 cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-rose-950/40' : 'bg-white border-slate-300 hover:bg-rose-50'}`}>
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button onClick={() => setShowManageRegistersModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-blue-500' : 'bg-white border-slate-300 hover:border-blue-500'}`}>
                <Layers className="w-3.5 h-3.5 text-indigo-500" /> Manage Registers (+/-)
              </button>

              <button 
                onClick={() => {
                  setEntryForm({ ...entryForm, register: activeRegister === 'ALL' ? 'SUB' : activeRegister });
                  setShowNewEntryModal(true);
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> New {activeRegister === 'ALL' ? 'SUB' : activeRegister} Entry
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* مین ورک اسپیس (Compact Grid - Zero Wasted Space) */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 py-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
        
        {/* بائیں طرف: ڈراپ ڈاؤن + مکمل 19 ISO رجسٹرز لسٹ + پلس (+) بٹن */}
        <aside className={`lg:col-span-3 rounded-xl border p-3 h-fit ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[11px] text-slate-500">ISO Registers ({registers.length - 1})</span>
            <button 
              onClick={() => setShowManageRegistersModal(true)}
              title="نیا رجسٹر شامل یا ختم کریں"
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[11px] cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add / Edit
            </button>
          </div>

          {/* فوری انتخاب کے لیے ڈراپ ڈاؤن لسٹ */}
          <div className="mb-2">
            <select 
              value={activeRegister} 
              onChange={(e) => setActiveRegister(e.target.value)}
              className={`w-full px-2.5 py-1.5 rounded-lg border font-semibold focus:outline-none focus:border-blue-500 ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'}`}
            >
              {registers.map(reg => {
                const count = reg.code === 'ALL' ? projectEntries.length : projectEntries.filter(e => e.register === reg.code).length;
                return <option key={reg.code} value={reg.code}>{reg.name} [{count}]</option>;
              })}
            </select>
          </div>

          {/* سائیڈ بار لسٹ (سکرول کے ساتھ تاکہ لمبی نہ ہو) */}
          <ul className="space-y-0.5 max-h-[540px] overflow-y-auto pr-1">
            {registers.map(reg => {
              const count = reg.code === 'ALL' ? projectEntries.length : projectEntries.filter(e => e.register === reg.code).length;
              const isActive = activeRegister === reg.code;
              return (
                <li key={reg.code}>
                  <button
                    onClick={() => setActiveRegister(reg.code)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                      isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">{reg.name}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* دائیں طرف: کارڈز، ایڈوانس سرچ اور ٹیبل */}
        <section className="lg:col-span-9 space-y-3">
          
          {/* اسٹیٹس کارڈز (Compact) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-[11px] text-slate-500">Total Records</p>
              <p className="text-xl font-bold mt-0.5">{projectEntries.length}</p>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-[11px] text-emerald-600 font-semibold">Approved (Code A / B)</p>
              <p className="text-xl font-bold mt-0.5">{projectEntries.filter(e => e.status.includes('Approved')).length}</p>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-[11px] text-amber-500 font-semibold">Under Review</p>
              <p className="text-xl font-bold mt-0.5">{projectEntries.filter(e => e.status === 'Under Review').length}</p>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <p className="text-[11px] text-rose-500 font-semibold">Action Required (C / D)</p>
              <p className="text-xl font-bold mt-0.5">{projectEntries.filter(e => e.status.includes('Action')).length}</p>
            </div>
          </div>

          {/* ایڈوانس سرچ اور ملٹی فلٹر بار */}
          <div className={`p-2.5 rounded-xl border flex flex-wrap items-center gap-2 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input 
                type="text"
                placeholder="Search Document ID, Title, Drawing No (e.g. ST-104), BOQ No (e.g. 03.2.1)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-8 pr-7 py-1.5 rounded-lg border focus:outline-none focus:border-blue-500 ${darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'}`}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select 
              value={disciplineFilter} onChange={(e) => setDisciplineFilter(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg border focus:outline-none ${darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'}`}
            >
              <option value="All">All Disciplines</option>
              <option value="Civil / Structure">Civil / Structure</option>
              <option value="Architecture">Architecture</option>
              <option value="Mechanical / HVAC">Mechanical / HVAC</option>
              <option value="Electrical / MEP">Electrical / MEP</option>
            </select>

            <select 
              value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg border focus:outline-none ${darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'}`}
            >
              <option value="All">All Statuses</option>
              <option value="Approved (Code A)">Approved (Code A)</option>
              <option value="Approved (Code B)">Approved (Code B)</option>
              <option value="Under Review">Under Review</option>
              <option value="Action Required (Code C)">Action Required (Code C)</option>
            </select>
          </div>

          {/* ڈیٹا ٹیبل */}
          <div className={`rounded-xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-bold text-sm">{registers.find(r => r.code === activeRegister)?.name}</h2>
              <span className="text-[11px] text-slate-500">Showing {filteredEntries.length} entries</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-[10px] uppercase border-b ${darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                    <th className="py-2 px-3">Document ID</th>
                    <th className="py-2 px-2">Rev</th>
                    <th className="py-2 px-3">Title, Drawing & BOQ Ref</th>
                    <th className="py-2 px-3">Discipline</th>
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Status</th>
                    <th className="py-2 px-3 text-right">Link / Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredEntries.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-6 text-center text-slate-500">
                        کوئی ریکارڈ نہیں ملا۔ سرچ فلٹر صاف کریں یا اوپر "+ New Entry" سے نیا ریکارڈ شامل کریں۔
                      </td>
                    </tr>
                  ) : (
                    filteredEntries.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="py-2 px-3 font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap">{item.id}</td>
                        <td className="py-2 px-2 whitespace-nowrap">{item.rev}</td>
                        <td className="py-2 px-3">
                          <p className="font-semibold leading-snug">{item.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            <span className="font-medium text-slate-600 dark:text-slate-300">Dwg:</span> {item.dwgNo} &nbsp;•&nbsp; 
                            <span className="font-medium text-slate-600 dark:text-slate-300">BOQ:</span> {item.boqNo}
                          </p>
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap">{item.discipline}</td>
                        <td className="py-2 px-3 whitespace-nowrap">{item.date}</td>
                        <td className="py-2 px-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.status.includes('Approved') ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
                            item.status === 'Under Review' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                            'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap text-right space-x-2">
                          {item.link && (
                            <a href={item.link} target="_blank" rel="noreferrer" title="فائل لنک کھولیں" className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300 hover:underline">
                              <ExternalLink className="w-3 h-3" /> Open
                            </a>
                          )}
                          <button onClick={() => handleDeleteEntry(item.id)} title="ڈیلیٹ کریں" className="text-slate-400 hover:text-rose-500 cursor-pointer">
                            <Trash2 className="w-3.5 h-3.5 inline" />
                          </button>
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

      {/* فوٹر */}
      <footer className={`mt-auto border-t py-2.5 px-3 text-[11px] ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'}`}>
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span><strong>ISO Master Log Register</strong> • ISO 19650 BIM Information Management System</span>
          <span>Developed by <strong className="text-blue-600 dark:text-blue-400">mahmood815-webdev</strong> © {new Date().getFullYear()}</span>
        </div>
      </footer>

      {/* ================= MODALS (پاپ اپ ونڈوز) ================= */}

      {/* 1. مکمل Project Info Modal */}
      {showProjectInfoModal && currentProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-xl p-5 shadow-2xl ${darkMode ? 'bg-slate-900 text-white border border-slate-700' : 'bg-white text-slate-800'}`}>
            <div className="flex justify-between items-center border-b pb-2.5 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold flex items-center gap-2"><Info className="w-4 h-4 text-blue-500" /> Project Information</h3>
              <button onClick={() => setShowProjectInfoModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Project Code:</span><span className="col-span-2 font-bold text-blue-600">{currentProject.id}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Project Title:</span><span className="col-span-2 font-semibold">{currentProject.name}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Client / Employer:</span><span className="col-span-2">{currentProject.client || 'N/A'}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Lead Consultant:</span><span className="col-span-2">{currentProject.consultant || 'N/A'}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Main Contractor:</span><span className="col-span-2">{currentProject.contractor || 'N/A'}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800"><span className="text-slate-500">Site Location:</span><span className="col-span-2">{currentProject.location || 'N/A'}</span></div>
              <div className="grid grid-cols-3 gap-2 py-1"><span className="text-slate-500">BIM Standard:</span><span className="col-span-2 font-medium text-emerald-600">ISO 19650-1 & 19650-2 Compliant</span></div>
            </div>
            <div className="mt-4 text-right">
              <button onClick={() => setShowProjectInfoModal(false)} className="px-4 py-1.5 rounded-lg bg-blue-600 text-white font-semibold">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* 2. نیا پروجیکٹ بنانے کا فارم */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-xl p-5 shadow-2xl ${darkMode ? 'bg-slate-900 text-white border border-slate-700' : 'bg-white text-slate-800'}`}>
            <h3 className="text-base font-bold mb-3">Create New Project</h3>
            <form onSubmit={handleAddProject} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Project Code *</label>
                  <input type="text" required placeholder="PRJ-2027" value={newProj.id} onChange={e => setNewProj({...newProj, id: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Site Location</label>
                  <input type="text" placeholder="Multan / Lahore" value={newProj.location} onChange={e => setNewProj({...newProj, location: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
              </div>
              <div>
                <label className="block mb-1 font-medium">Project Title *</label>
                <input type="text" required placeholder="4-Marla Commercial Plaza" value={newProj.name} onChange={e => setNewProj({...newProj, name: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div>
                <label className="block mb-1 font-medium">Client Name</label>
                <input type="text" value={newProj.client} onChange={e => setNewProj({...newProj, client: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Consultant</label>
                  <input type="text" value={newProj.consultant} onChange={e => setNewProj({...newProj, consultant: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Contractor</label>
                  <input type="text" value={newProj.contractor} onChange={e => setNewProj({...newProj, contractor: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNewProjectModal(false)} className="px-3 py-1.5 rounded border dark:border-slate-700">Cancel</button>
                <button type="submit" className="px-4 py-1.5 rounded bg-blue-600 text-white font-semibold">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. نئی انٹری (Submittal / Document + Link) شامل کرنے کا پاپ اپ */}
      {showNewEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-xl p-5 shadow-2xl ${darkMode ? 'bg-slate-900 text-white border border-slate-700' : 'bg-white text-slate-800'}`}>
            <div className="flex justify-between items-center border-b pb-2 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold">Add New Record / Submittal</h3>
              <button onClick={() => setShowNewEntryModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAddEntry} className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block mb-1 font-medium">Register Type</label>
                  <select value={entryForm.register} onChange={e => setEntryForm({...entryForm, register: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700">
                    {registers.filter(r => r.code !== 'ALL').map(r => <option key={r.code} value={r.code}>{r.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-medium">Revision</label>
                  <input type="text" value={entryForm.rev} onChange={e => setEntryForm({...entryForm, rev: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Document / Submittal Title *</label>
                <input type="text" required placeholder="e.g., Foundation Reinforcement Shop Drawing" value={entryForm.title} onChange={e => setEntryForm({...entryForm, title: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Drawing Number (Dwg No.)</label>
                  <input type="text" placeholder="e.g., DWG-ST-104" value={entryForm.dwgNo} onChange={e => setEntryForm({...entryForm, dwgNo: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
                <div>
                  <label className="block mb-1 font-medium">BOQ Reference (BOQ No.)</label>
                  <input type="text" placeholder="e.g., BOQ-03.2.1" value={entryForm.boqNo} onChange={e => setEntryForm({...entryForm, boqNo: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Discipline</label>
                  <select value={entryForm.discipline} onChange={e => setEntryForm({...entryForm, discipline: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700">
                    <option>Civil / Structure</option>
                    <option>Architecture</option>
                    <option>Mechanical / HVAC</option>
                    <option>Electrical / MEP</option>
                    <option>QA / QC</option>
                    <option>HSE / Safety</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-medium">Approval Status</label>
                  <select value={entryForm.status} onChange={e => setEntryForm({...entryForm, status: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700">
                    <option>Under Review</option>
                    <option>Approved (Code A)</option>
                    <option>Approved (Code B)</option>
                    <option>Action Required (Code C)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Document / Cloud Link (Google Drive, SharePoint, URL)</label>
                <input type="url" placeholder="https://drive.google.com/..." value={entryForm.link} onChange={e => setEntryForm({...entryForm, link: e.target.value})} className="w-full px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700" />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNewEntryModal(false)} className="px-3 py-1.5 rounded border dark:border-slate-700">Cancel</button>
                <button type="submit" className="px-4 py-1.5 rounded bg-blue-600 text-white font-semibold">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. رجسٹرز ایڈ اور ریموو کرنے کا پاپ اپ (+/- Register Manager Modal) */}
      {showManageRegistersModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-xl p-5 shadow-2xl ${darkMode ? 'bg-slate-900 text-white border border-slate-700' : 'bg-white text-slate-800'}`}>
            <div className="flex justify-between items-center border-b pb-2 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold">Manage ISO Registers (Add / Remove)</h3>
              <button onClick={() => setShowManageRegistersModal(false)}><X className="w-4 h-4" /></button>
            </div>

            {/* نیا رجسٹر شامل کرنے کا فارم */}
            <form onSubmit={handleAddRegister} className="flex gap-2 mb-4">
              <input 
                type="text" required placeholder="Code (e.g. DWG)" maxLength={6}
                value={newRegCode} onChange={e => setNewRegCode(e.target.value)}
                className="w-24 px-2.5 py-1.5 rounded border uppercase dark:bg-slate-800 dark:border-slate-700"
              />
              <input 
                type="text" required placeholder="Register Name (e.g. Design Drawings)"
                value={newRegName} onChange={e => setNewRegName(e.target.value)}
                className="flex-1 px-2.5 py-1.5 rounded border dark:bg-slate-800 dark:border-slate-700"
              />
              <button type="submit" className="px-3 py-1.5 rounded bg-blue-600 text-white font-semibold flex items-center gap-1 cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            {/* موجودہ رجسٹرز کی لسٹ (Remove بٹن کے ساتھ) */}
            <div className="max-h-64 overflow-y-auto divide-y dark:divide-slate-800 border rounded-lg dark:border-slate-800">
              {registers.filter(r => r.code !== 'ALL').map(reg => (
                <div key={reg.code} className="flex items-center justify-between px-3 py-2">
                  <span><strong>{reg.code}</strong> — {reg.name}</span>
                  {reg.code !== 'SUB' && (
                    <button onClick={() => handleRemoveRegister(reg.code)} className="text-rose-500 hover:underline text-[11px] flex items-center gap-1 cursor-pointer">
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 text-right">
              <button onClick={() => setShowManageRegistersModal(false)} className="px-4 py-1.5 rounded bg-slate-200 dark:bg-slate-800 font-semibold">Done</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}