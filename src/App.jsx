import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Plus,
  Info,
  Trash2,
  Search,
  MapPin,
  Calendar,
  ShieldCheck,
  LogOut,
  ExternalLink,
  X,
  Layers,
  CheckSquare,
  Square,
  Code2,
  Briefcase,
  Pencil,
  Eye,
  BarChart3,
  HardHat,
  Download
} from 'lucide-react';

// Standard ISO 19650 Registers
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
  { code: 'VO', name: 'Variation Orders (VO)' },
  { code: 'IPC', name: 'Interim Payment Cert. (IPC)' },
  { code: 'HSE', name: 'HSE Safety Reports (HSE)' },
  { code: 'SNAG', name: 'Snag & Handover List (SNAG)' }
];

const STATUS_OPTIONS = [
  'Approved (Code A)',
  'Approved as Noted (Code B)',
  'Under Review',
  'Action Required (Code C)',
  'Rejected (Code D)'
];

const DISCIPLINE_OPTIONS = [
  'Civil / Structure',
  'Architecture',
  'Mechanical / HVAC',
  'Electrical / MEP',
  'QA / QC',
  'HSE / Safety'
];

// ISO 45001 & ISO 19650 Construction Management Checklist
const DEFAULT_HSE_CHECKLIST = [
  {
    id: 'hse-1',
    isoRef: 'ISO 45001 Cl. 8.1.2',
    category: 'Site & Access',
    label: 'Site perimeter fencing, warning signage & controlled access verified',
    checked: true
  },
  {
    id: 'hse-2',
    isoRef: 'ISO 45001 Cl. 8.1',
    category: 'PPE Compliance',
    label: 'Mandatory PPE (helmets, safety boots, high-vis vests, harnesses) enforced on site',
    checked: true
  },
  {
    id: 'hse-3',
    isoRef: 'ISO 19650-2 Cl. 5.4',
    category: 'Method & Risk',
    label: 'Approved Method Statements (MST) & Risk Assessments (HIRA) issued for active tasks',
    checked: true
  },
  {
    id: 'hse-4',
    isoRef: 'ISO 45001 Cl. 8.1.4',
    category: 'Equipment & Lifting',
    label: 'Cranes, scaffolding, excavation shoring & power tools inspected & tagged',
    checked: false
  },
  {
    id: 'hse-5',
    isoRef: 'ISO 45001 Cl. 8.2',
    category: 'Emergency Readiness',
    label: 'First-aid station, fire extinguishers & emergency evacuation routes accessible',
    checked: false
  },
  {
    id: 'hse-6',
    isoRef: 'ISO 14001 / 45001',
    category: 'Housekeeping & Waste',
    label: 'Material stacking, rebar caps & construction waste segregation maintained',
    checked: true
  }
];

const DEFAULT_PROJECTS = [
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
    status: 'Approved as Noted (Code B)',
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

const SOCIAL_PROFILES = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/mahmood815-webdev'
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mahmood815webdev/'
  }
};

function normalizeStatusLabel(status) {
  if (!status) return 'Under Review';
  if (status === 'Approved (Code B)') return 'Approved as Noted (Code B)';
  return status;
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

function getStatusBadgeClass(status) {
  const normalized = normalizeStatusLabel(status);
  if (normalized === 'Approved (Code A)') {
    return 'bg-emerald-900 text-emerald-100 border border-emerald-500/70';
  }
  if (normalized === 'Approved as Noted (Code B)') {
    return 'bg-sky-900 text-sky-100 border border-sky-400/70';
  }
  if (normalized === 'Under Review') {
    return 'bg-amber-900 text-amber-100 border border-amber-400/70';
  }
  if (normalized === 'Rejected (Code D)') {
    return 'bg-rose-950 text-rose-100 border border-rose-500';
  }
  return 'bg-orange-900 text-orange-100 border border-orange-400/70';
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState('Alipur, Pakistan • 23°C Clear');
  const [isEditingLocation, setIsEditingLocation] = useState(false);

  const [socialStatus, setSocialStatus] = useState({
    type: 'ready',
    text: 'Profiles ready — opens in a new browser window'
  });

  const [projects, setProjects] = useState(() => readStorage('iso_projects', DEFAULT_PROJECTS));
  const [selectedProjectId, setSelectedProjectId] = useState(() => {
    const initial = readStorage('iso_projects', DEFAULT_PROJECTS);
    return initial[0]?.id || 'PRJ-2026';
  });
  const [registers, setRegisters] = useState(() => readStorage('iso_registers', DEFAULT_REGISTERS));
  const [activeRegister, setActiveRegister] = useState('SUB');
  const [entries, setEntries] = useState(() => {
    const loaded = readStorage('iso_entries', INITIAL_ENTRIES);
    return loaded.map((item) => ({ ...item, status: normalizeStatusLabel(item.status) }));
  });
  const [hseChecklist, setHseChecklist] = useState(() =>
    readStorage('iso_hse_checklist', DEFAULT_HSE_CHECKLIST)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [disciplineFilter, setDisciplineFilter] = useState('All');

  const [showHseModal, setShowHseModal] = useState(false);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showProjectInfoModal, setShowProjectInfoModal] = useState(false);
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);
  const [showManageRegistersModal, setShowManageRegistersModal] = useState(false);
  const [viewEntry, setViewEntry] = useState(null);
  const [editingEntryId, setEditingEntryId] = useState(null);

  const [newProj, setNewProj] = useState({
    id: '',
    name: '',
    client: '',
    consultant: '',
    contractor: '',
    location: ''
  });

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

  const [newRegCode, setNewRegCode] = useState('');
  const [newRegName, setNewRegName] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('iso_projects', JSON.stringify(projects));
    } catch {
      // Ignore storage errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('iso_registers', JSON.stringify(registers));
    } catch {
      // Ignore storage errors
    }
  }, [registers]);

  useEffect(() => {
    try {
      localStorage.setItem('iso_entries', JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  useEffect(() => {
    try {
      localStorage.setItem('iso_hse_checklist', JSON.stringify(hseChecklist));
    } catch {
      // Ignore storage errors
    }
  }, [hseChecklist]);

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const checkedHseCount = hseChecklist.filter((item) => item.checked).length;

  const subtleBtnClass = darkMode
    ? 'bg-slate-800/90 border-slate-600 text-slate-100 hover:bg-slate-700 hover:border-sky-400 hover:text-white'
    : 'bg-white border-slate-300 text-slate-800 hover:bg-sky-50 hover:border-sky-500 hover:text-slate-950';

  const editBtnClass = darkMode
    ? 'bg-sky-950 border-sky-500 text-sky-100 hover:bg-sky-700 hover:text-white'
    : 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-600 hover:text-white';

  const inputClass = darkMode
    ? 'bg-slate-800/90 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-sky-400'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-sky-600';

  const handleOpenSocial = (platformKey) => {
    const profile = SOCIAL_PROFILES[platformKey];
    if (!profile) return;

    const timeStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    const newWin = window.open(profile.url, '_blank', 'noopener,noreferrer');

    if (newWin) {
      setSocialStatus({
        type: 'opened',
        text: `Opened ${profile.label} in new window at ${timeStr}`
      });
    } else {
      setSocialStatus({
        type: 'blocked',
        text: `Popup blocked for ${profile.label} — allow popups for this site`
      });
    }
  };

  const toggleHseItem = (id) => {
    setHseChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProj.id.trim() || !newProj.name.trim()) return;
    const formattedCode = newProj.id.trim().toUpperCase();
    if (projects.some((p) => p.id === formattedCode)) {
      alert('Project code already exists.');
      return;
    }
    const created = {
      ...newProj,
      id: formattedCode,
      name: newProj.name.trim().toUpperCase(),
      startDate: new Date().toISOString().split('T')[0]
    };
    setProjects((prev) => [...prev, created]);
    setSelectedProjectId(created.id);
    setNewProj({ id: '', name: '', client: '', consultant: '', contractor: '', location: '' });
    setShowNewProjectModal(false);
  };

  const handleDeleteProject = () => {
    if (projects.length <= 1) {
      alert('At least one active project is required.');
      return;
    }
    if (window.confirm(`Delete project ${selectedProjectId}?`)) {
      const updated = projects.filter((p) => p.id !== selectedProjectId);
      setProjects(updated);
      setSelectedProjectId(updated[0].id);
    }
  };

  const openCreateEntryModal = () => {
    setEditingEntryId(null);
    setEntryForm({
      register: activeRegister === 'ALL' ? 'SUB' : activeRegister,
      rev: 'Rev 0',
      title: '',
      dwgNo: '',
      boqNo: '',
      discipline: disciplineFilter === 'All' ? 'Civil / Structure' : disciplineFilter,
      status: 'Under Review',
      link: ''
    });
    setShowNewEntryModal(true);
  };

  const openEditEntryModal = (item) => {
    setEditingEntryId(item.id);
    setEntryForm({
      register: item.register,
      rev: item.rev,
      title: item.title,
      dwgNo: item.dwgNo === 'N/A' ? '' : item.dwgNo,
      boqNo: item.boqNo === 'N/A' ? '' : item.boqNo,
      discipline: item.discipline,
      status: normalizeStatusLabel(item.status),
      link: item.link || ''
    });
    setShowNewEntryModal(true);
  };

  const handleSaveEntry = (e) => {
    e.preventDefault();
    if (!entryForm.title.trim()) return;

    const normalizedStatus = normalizeStatusLabel(entryForm.status);

    if (editingEntryId) {
      setEntries((prev) =>
        prev.map((item) =>
          item.id === editingEntryId
            ? {
                ...item,
                register: entryForm.register,
                rev: entryForm.rev.trim() || 'Rev 0',
                title: entryForm.title.trim(),
                dwgNo: entryForm.dwgNo.trim() || 'N/A',
                boqNo: entryForm.boqNo.trim() || 'N/A',
                discipline: entryForm.discipline,
                status: normalizedStatus,
                link: entryForm.link.trim()
              }
            : item
        )
      );
      setEditingEntryId(null);
      setShowNewEntryModal(false);
      return;
    }

    const regCode = entryForm.register === 'ALL' ? 'SUB' : entryForm.register;
    const count =
      entries.filter((item) => item.projectId === selectedProjectId && item.register === regCode)
        .length + 1;
    const newDocId = `${selectedProjectId}-CON-Z1-${regCode}-${String(count).padStart(4, '0')}`;

    const newItem = {
      id: newDocId,
      projectId: selectedProjectId,
      register: regCode,
      rev: entryForm.rev.trim() || 'Rev 0',
      title: entryForm.title.trim(),
      dwgNo: entryForm.dwgNo.trim() || 'N/A',
      boqNo: entryForm.boqNo.trim() || 'N/A',
      discipline: entryForm.discipline,
      date: new Date().toISOString().split('T')[0],
      status: normalizedStatus,
      link: entryForm.link.trim()
    };

    setEntries((prev) => [newItem, ...prev]);
    setShowNewEntryModal(false);
  };

  const handleDeleteEntry = (id) => {
    if (window.confirm('Delete this document record?')) {
      setEntries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleAddRegister = (e) => {
    e.preventDefault();
    if (!newRegCode.trim() || !newRegName.trim()) return;
    const code = newRegCode.toUpperCase().trim();
    if (registers.some((r) => r.code === code)) {
      alert('This register code already exists.');
      return;
    }
    setRegisters((prev) => [...prev, { code, name: `${newRegName.trim()} (${code})` }]);
    setNewRegCode('');
    setNewRegName('');
  };

  const handleRemoveRegister = (code) => {
    if (code === 'ALL' || code === 'SUB') {
      alert('Core registers (ALL / SUB) cannot be removed.');
      return;
    }
    setRegisters((prev) => prev.filter((r) => r.code !== code));
    if (activeRegister === code) setActiveRegister('ALL');
  };

  const projectEntries = entries.filter((e) => e.projectId === selectedProjectId);

  const filteredEntries = projectEntries.filter((item) => {
    const matchesReg = activeRegister === 'ALL' || item.register === activeRegister;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      (item.dwgNo && item.dwgNo.toLowerCase().includes(q)) ||
      (item.boqNo && item.boqNo.toLowerCase().includes(q)) ||
      item.discipline.toLowerCase().includes(q);
    const itemStatus = normalizeStatusLabel(item.status);
    const matchesStatus = statusFilter === 'All' || itemStatus === statusFilter;
    const matchesDisc = disciplineFilter === 'All' || item.discipline === disciplineFilter;
    return matchesReg && matchesSearch && matchesStatus && matchesDisc;
  });

  const handleExportCsv = () => {
    if (filteredEntries.length === 0) {
      alert('No records available to export under current filters.');
      return;
    }

    const headers = [
      'Doc ID',
      'Project ID',
      'Register',
      'Revision',
      'Title',
      'Drawing No.',
      'BOQ Ref',
      'Discipline',
      'Date',
      'Status',
      'Document Link'
    ];

    const rows = filteredEntries.map((item) => [
      escapeCsvCell(item.id),
      escapeCsvCell(item.projectId),
      escapeCsvCell(item.register),
      escapeCsvCell(item.rev),
      escapeCsvCell(item.title),
      escapeCsvCell(item.dwgNo),
      escapeCsvCell(item.boqNo),
      escapeCsvCell(item.discipline),
      escapeCsvCell(item.date),
      escapeCsvCell(normalizeStatusLabel(item.status)),
      escapeCsvCell(item.link || '')
    ]);

    const csvContent = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const stamp = new Date().toISOString().split('T')[0];
    const linkEl = document.createElement('a');
    linkEl.href = url;
    linkEl.setAttribute('download', `${selectedProjectId}-${activeRegister}-Master-Log-${stamp}.csv`);
    document.body.appendChild(linkEl);
    linkEl.click();
    document.body.removeChild(linkEl);
    URL.revokeObjectURL(url);
  };

  const codeACount = projectEntries.filter(
    (e) => normalizeStatusLabel(e.status) === 'Approved (Code A)'
  ).length;
  const codeBCount = projectEntries.filter(
    (e) => normalizeStatusLabel(e.status) === 'Approved as Noted (Code B)'
  ).length;
  const reviewCount = projectEntries.filter(
    (e) => normalizeStatusLabel(e.status) === 'Under Review'
  ).length;
  const codeCCount = projectEntries.filter(
    (e) => normalizeStatusLabel(e.status) === 'Action Required (Code C)'
  ).length;
  const codeDCount = projectEntries.filter(
    (e) => normalizeStatusLabel(e.status) === 'Rejected (Code D)'
  ).length;

  const totalCount = projectEntries.length || 1;
  const statusChartItems = [
    {
      label: 'Code A (Approved)',
      filterValue: 'Approved (Code A)',
      count: codeACount,
      pct: Math.round((codeACount / totalCount) * 100),
      barClass: 'bg-emerald-500',
      textClass: 'text-emerald-700 dark:text-emerald-300'
    },
    {
      label: 'Code B (As Noted)',
      filterValue: 'Approved as Noted (Code B)',
      count: codeBCount,
      pct: Math.round((codeBCount / totalCount) * 100),
      barClass: 'bg-sky-500',
      textClass: 'text-sky-700 dark:text-sky-300'
    },
    {
      label: 'Under Review',
      filterValue: 'Under Review',
      count: reviewCount,
      pct: Math.round((reviewCount / totalCount) * 100),
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700 dark:text-amber-300'
    },
    {
      label: 'Code C (Action Req.)',
      filterValue: 'Action Required (Code C)',
      count: codeCCount,
      pct: Math.round((codeCCount / totalCount) * 100),
      barClass: 'bg-orange-500',
      textClass: 'text-orange-700 dark:text-orange-300'
    },
    {
      label: 'Code D (Rejected)',
      filterValue: 'Rejected (Code D)',
      count: codeDCount,
      pct: Math.round((codeDCount / totalCount) * 100),
      barClass: 'bg-rose-500',
      textClass: 'text-rose-700 dark:text-rose-300'
    }
  ];

  const disciplinePalette = [
    { barClass: 'bg-blue-600', textClass: 'text-blue-700 dark:text-blue-300' },
    { barClass: 'bg-indigo-500', textClass: 'text-indigo-700 dark:text-indigo-300' },
    { barClass: 'bg-cyan-500', textClass: 'text-cyan-700 dark:text-cyan-300' },
    { barClass: 'bg-amber-500', textClass: 'text-amber-700 dark:text-amber-300' },
    { barClass: 'bg-emerald-600', textClass: 'text-emerald-700 dark:text-emerald-300' },
    { barClass: 'bg-rose-500', textClass: 'text-rose-700 dark:text-rose-300' }
  ];

  const disciplineChartItems = DISCIPLINE_OPTIONS.map((disc, idx) => {
    const count = projectEntries.filter((e) => e.discipline === disc).length;
    const pct = Math.round((count / totalCount) * 100);
    const palette = disciplinePalette[idx % disciplinePalette.length];
    return {
      label: disc,
      count,
      pct,
      barClass: palette.barClass,
      textClass: palette.textClass
    };
  });

  return (
    <div
      className={`min-h-screen flex flex-col text-[12.5px] leading-snug transition-colors duration-200 ${
        darkMode
          ? 'bg-slate-950 text-slate-100 tracking-[0.01em]'
          : 'bg-slate-100 text-slate-800'
      }`}
    >
      {/* Top Navbar */}
      <header
        className={`sticky top-0 z-30 border-b ${
          darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-600 to-blue-800 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              M!
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm">mahmood815-webdev</span>
                <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200 border border-sky-300/60 dark:border-sky-700 font-semibold text-[11px]">
                  {selectedProjectId}
                </span>
              </div>
              <p
                className={`text-[11px] leading-none mt-0.5 ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                ISO 19650 BIM & Construction Document Control System
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs ${
              darkMode
                ? 'bg-slate-800 border-slate-600 text-slate-100'
                : 'bg-slate-50 border-slate-300 text-slate-800'
            }`}
          >
            <span className="flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-sky-500" />
              {new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
            <span className="opacity-40">|</span>
            {isEditingLocation ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="px-1.5 py-0.5 rounded border bg-white text-slate-900 text-xs w-44"
                />
                <button
                  type="button"
                  onClick={() => setIsEditingLocation(false)}
                  className="px-2 py-0.5 bg-sky-600 hover:bg-sky-700 text-white rounded cursor-pointer"
                >
                  Save
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditingLocation(true)}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-sky-100/70 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 transition-colors cursor-pointer"
                title="Click to edit site location"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{location}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenSocial('github')}
              title="Open GitHub Profile (https://github.com/mahmood815-webdev)"
              className={`group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-semibold text-xs transition-all duration-150 cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-slate-100 hover:bg-slate-100 hover:text-slate-950 hover:border-slate-100'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
              <span>GitHub</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenSocial('linkedin')}
              title="Open LinkedIn Profile (https://www.linkedin.com/in/mahmood815webdev/)"
              className={`group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-semibold text-xs transition-all duration-150 cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-sky-300 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]'
                  : 'bg-white border-sky-300 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
              <span>LinkedIn</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-semibold transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-amber-300 hover:bg-amber-400/20 hover:border-amber-300 hover:text-amber-200'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-amber-50 hover:border-amber-400 hover:text-amber-900'
              }`}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={() => setShowHseModal(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 hover:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-700 dark:hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> HSE {checkedHseCount}/{hseChecklist.length}
            </button>

            <button
              type="button"
              onClick={() => alert('Session Saved & Logged Out')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-slate-200 hover:bg-rose-950 hover:border-rose-500 hover:text-rose-200'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-rose-50 hover:border-rose-400 hover:text-rose-700'
              }`}
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* Project Action Sub-Bar */}
        <div
          className={`border-t px-3 py-1.5 ${
            darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border focus:outline-none ${inputClass}`}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id} — {p.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowNewProjectModal(true)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${subtleBtnClass}`}
              >
                <Plus className="w-3.5 h-3.5 text-sky-500" /> New Project
              </button>

              <button
                type="button"
                onClick={() => setShowProjectInfoModal(true)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${subtleBtnClass}`}
              >
                <Info className="w-3.5 h-3.5 text-sky-500" /> Info
              </button>

              <button
                type="button"
                onClick={handleDeleteProject}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                  darkMode
                    ? 'bg-slate-800 border-slate-600 text-rose-300 hover:bg-rose-950 hover:border-rose-500 hover:text-rose-200'
                    : 'bg-white border-slate-300 text-rose-600 hover:bg-rose-50 hover:border-rose-400 hover:text-rose-700'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowManageRegistersModal(true)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${subtleBtnClass}`}
              >
                <Layers className="w-3.5 h-3.5 text-amber-500" /> Manage Registers (+/-)
              </button>

              <button
                type="button"
                onClick={openCreateEntryModal}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> New{' '}
                {activeRegister === 'ALL' ? 'SUB' : activeRegister} Entry
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 py-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left Sidebar */}
        <aside
          className={`lg:col-span-3 xl:col-span-2 rounded-xl border p-2.5 h-fit ${
            darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200 dark:border-slate-700">
            <span
              className={`font-bold uppercase tracking-wider text-[11px] ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Registers ({registers.length - 1})
            </span>
            <button
              type="button"
              onClick={() => setShowManageRegistersModal(true)}
              title="Add or remove custom ISO registers"
              className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-semibold text-[11px] transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add
            </button>
          </div>

          <div className="mb-2">
            <select
              value={activeRegister}
              onChange={(e) => setActiveRegister(e.target.value)}
              className={`w-full px-2 py-1.5 rounded-lg border font-semibold text-xs focus:outline-none ${inputClass}`}
            >
              {registers.map((reg) => {
                const count =
                  reg.code === 'ALL'
                    ? projectEntries.length
                    : projectEntries.filter((e) => e.register === reg.code).length;
                return (
                  <option key={reg.code} value={reg.code}>
                    {reg.name} [{count}]
                  </option>
                );
              })}
            </select>
          </div>

          <ul className="space-y-0.5 max-h-[540px] overflow-y-auto pr-0.5">
            {registers.map((reg) => {
              const count =
                reg.code === 'ALL'
                  ? projectEntries.length
                  : projectEntries.filter((e) => e.register === reg.code).length;
              const isActive = activeRegister === reg.code;
              return (
                <li key={reg.code}>
                  <button
                    type="button"
                    onClick={() => setActiveRegister(reg.code)}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg font-medium text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-600 text-white'
                        : darkMode
                        ? 'text-slate-200 hover:bg-slate-800 hover:text-white'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-slate-950'
                    }`}
                  >
                    <span className="truncate">{reg.name}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[11px] font-semibold ml-1 ${
                        isActive
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right Content Area */}
        <section className="lg:col-span-9 xl:col-span-10 space-y-3 min-w-0">
          {/* Status KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter('All')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-slate-500 ${
                statusFilter === 'All'
                  ? 'ring-2 ring-sky-500 border-sky-500'
                  : darkMode
                  ? 'border-slate-700 hover:border-slate-500'
                  : 'border-slate-200 hover:border-slate-300'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className={`text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Total Records
              </p>
              <p className="text-lg font-bold mt-0.5">{projectEntries.length}</p>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('Approved (Code A)')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-emerald-500 ${
                statusFilter === 'Approved (Code A)'
                  ? 'ring-2 ring-emerald-500 border-emerald-500'
                  : darkMode
                  ? 'border-slate-700 hover:border-emerald-500'
                  : 'border-slate-200 hover:border-emerald-300'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                Approved (Code A)
              </p>
              <p className="text-lg font-bold mt-0.5">{codeACount}</p>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('Approved as Noted (Code B)')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-sky-500 ${
                statusFilter === 'Approved as Noted (Code B)'
                  ? 'ring-2 ring-sky-500 border-sky-500'
                  : darkMode
                  ? 'border-slate-700 hover:border-sky-500'
                  : 'border-slate-200 hover:border-sky-300'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className="text-[11px] text-sky-700 dark:text-sky-300 font-semibold">
                Approved as Noted (B)
              </p>
              <p className="text-lg font-bold mt-0.5">{codeBCount}</p>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('Under Review')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-amber-500 ${
                statusFilter === 'Under Review'
                  ? 'ring-2 ring-amber-500 border-amber-500'
                  : darkMode
                  ? 'border-slate-700 hover:border-amber-500'
                  : 'border-slate-200 hover:border-amber-300'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
                Under Review
              </p>
              <p className="text-lg font-bold mt-0.5">{reviewCount}</p>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('Action Required (Code C)')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-orange-500 ${
                statusFilter === 'Action Required (Code C)'
                  ? 'ring-2 ring-orange-500 border-orange-500'
                  : darkMode
                  ? 'border-slate-700 hover:border-orange-500'
                  : 'border-slate-200 hover:border-orange-300'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className="text-[11px] text-orange-700 dark:text-orange-300 font-semibold">
                Action Req. (Code C)
              </p>
              <p className="text-lg font-bold mt-0.5">{codeCCount}</p>
            </button>

            <button
              type="button"
              onClick={() => setStatusFilter('Rejected (Code D)')}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer border-l-4 border-l-rose-500 ${
                statusFilter === 'Rejected (Code D)'
                  ? 'ring-2 ring-rose-500 border-rose-500'
                  : darkMode
                  ? 'border-rose-900/80 hover:border-rose-500'
                  : 'border-rose-200 hover:border-rose-400'
              } ${darkMode ? 'bg-slate-900' : 'bg-white shadow-sm'}`}
            >
              <p className="text-[11px] text-rose-700 dark:text-rose-300 font-semibold">
                Rejected (Code D)
              </p>
              <p className="text-lg font-bold mt-0.5 text-rose-700 dark:text-rose-300">
                {codeDCount}
              </p>
            </button>
          </div>

          {/* Analytics Graphs: Status & Discipline */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
            {/* Submittal Approval & Code Graph */}
            <div
              className={`p-3 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-sky-500" />
                  <h3 className="font-bold text-xs uppercase tracking-wider">
                    Submittal Status & Code Distribution
                  </h3>
                </div>
                <span className={`text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Click bar to filter status
                </span>
              </div>

              <div className="space-y-2">
                {statusChartItems.map((bar) => {
                  const isSelected = statusFilter === bar.filterValue;
                  return (
                    <button
                      key={bar.label}
                      type="button"
                      onClick={() => setStatusFilter(isSelected ? 'All' : bar.filterValue)}
                      className={`w-full p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-sky-500 ring-1 ring-sky-500 bg-sky-50/50 dark:bg-slate-800'
                          : darkMode
                          ? 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                          : 'border-slate-200 bg-slate-50/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                        <span className={bar.textClass}>{bar.label}</span>
                        <span>
                          {bar.count} ({bar.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${bar.barClass}`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Discipline Distribution Graph */}
            <div
              className={`p-3 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <HardHat className="w-4 h-4 text-amber-500" />
                  <h3 className="font-bold text-xs uppercase tracking-wider">
                    Discipline Workload Distribution
                  </h3>
                </div>
                <span className={`text-[11px] ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Click bar to filter discipline
                </span>
              </div>

              <div className="space-y-2">
                {disciplineChartItems.map((bar) => {
                  const isSelected = disciplineFilter === bar.label;
                  return (
                    <button
                      key={bar.label}
                      type="button"
                      onClick={() => setDisciplineFilter(isSelected ? 'All' : bar.label)}
                      className={`w-full p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 ring-1 ring-amber-500 bg-amber-50/40 dark:bg-slate-800'
                          : darkMode
                          ? 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                          : 'border-slate-200 bg-slate-50/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                        <span className={bar.textClass}>{bar.label}</span>
                        <span>
                          {bar.count} ({bar.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${bar.barClass}`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div
            className={`p-2.5 rounded-xl border flex flex-wrap items-center gap-2 ${
              darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search Document ID, Title, Drawing No (e.g. ST-104), BOQ No (e.g. 03.2.1)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-8 pr-7 py-1.5 rounded-lg border focus:outline-none ${inputClass}`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={disciplineFilter}
              onChange={(e) => setDisciplineFilter(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg border focus:outline-none ${inputClass}`}
            >
              <option value="All">All Disciplines</option>
              {DISCIPLINE_OPTIONS.map((disc) => (
                <option key={disc} value={disc}>
                  {disc}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg border focus:outline-none ${inputClass}`}
            >
              <option value="All">All Statuses (A / B / C / D)</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div
            className={`rounded-xl border overflow-hidden ${
              darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-sm">
                {registers.find((r) => r.code === activeRegister)?.name}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Showing {filteredEntries.length} entries
                  {disciplineFilter !== 'All' ? ` • Discipline: ${disciplineFilter}` : ''}
                  {statusFilter !== 'All' ? ` • Status: ${statusFilter}` : ''}
                </span>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  title="Download filtered records as CSV for Excel"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`text-[11px] uppercase border-b ${
                      darkMode
                        ? 'bg-slate-800 border-slate-700 text-slate-200'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <th className="py-2 px-2.5">Doc ID</th>
                    <th className="py-2 px-1.5">Rev</th>
                    <th className="py-2 px-2.5 min-w-[230px]">Title & Ref</th>
                    <th className="py-2 px-2">Discipline</th>
                    <th className="py-2 px-2">Date</th>
                    <th className="py-2 px-2">Status</th>
                    <th
                      className={`py-2 px-2.5 text-right sticky right-0 z-10 ${
                        darkMode ? 'bg-slate-800' : 'bg-slate-100'
                      }`}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredEntries.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className={`py-6 text-center ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        No matching records found. Clear filters or click &ldquo;+ New Entry&rdquo; to
                        add a record.
                      </td>
                    </tr>
                  ) : (
                    filteredEntries.map((item) => {
                      const rowBg = darkMode
                        ? 'bg-slate-900 text-slate-100 group-hover:bg-slate-800'
                        : 'bg-white text-slate-800 group-hover:bg-sky-50';
                      const displayStatus = normalizeStatusLabel(item.status);
                      return (
                        <tr
                          key={item.id}
                          className={`group transition-colors ${
                            darkMode
                              ? 'text-slate-100 hover:bg-slate-800/95'
                              : 'text-slate-800 hover:bg-sky-50/90'
                          }`}
                        >
                          <td className="py-2 px-2.5 font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap text-xs">
                            {item.id}
                          </td>
                          <td className="py-2 px-1.5 whitespace-nowrap font-medium text-xs">
                            {item.rev}
                          </td>
                          <td className="py-2 px-2.5 max-w-md">
                            <p
                              className="font-semibold text-xs line-clamp-2"
                              title={item.title}
                            >
                              {item.title}
                            </p>
                            <p
                              className={`text-[11px] mt-0.5 truncate ${
                                darkMode ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              <span className="font-semibold">Dwg:</span> {item.dwgNo} &nbsp;•&nbsp;
                              <span className="font-semibold">BOQ:</span> {item.boqNo}
                            </p>
                          </td>
                          <td className="py-2 px-2 whitespace-nowrap text-xs">{item.discipline}</td>
                          <td className="py-2 px-2 whitespace-nowrap text-xs">{item.date}</td>
                          <td className="py-2 px-2 whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(
                                displayStatus
                              )}`}
                            >
                              {displayStatus}
                            </span>
                          </td>
                          <td
                            className={`py-2 px-2.5 whitespace-nowrap text-right sticky right-0 transition-colors ${rowBg}`}
                          >
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setViewEntry(item)}
                                title="Read full details"
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-medium transition-colors cursor-pointer ${subtleBtnClass}`}
                              >
                                <Eye className="w-3 h-3" /> Read
                              </button>

                              <button
                                type="button"
                                onClick={() => openEditEntryModal(item)}
                                title="Edit record"
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-semibold transition-colors cursor-pointer ${editBtnClass}`}
                              >
                                <Pencil className="w-3 h-3" /> Edit
                              </button>

                              {item.link && (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Open attached document link"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-medium transition-colors"
                                >
                                  <ExternalLink className="w-3 h-3" /> Open
                                </a>
                              )}

                              <button
                                type="button"
                                onClick={() => handleDeleteEntry(item.id)}
                                title="Delete record"
                                className={`p-1 rounded border transition-colors cursor-pointer ${
                                  darkMode
                                    ? 'bg-slate-800 border-slate-700 text-rose-300 hover:bg-rose-950 hover:border-rose-500'
                                    : 'bg-white border-slate-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300'
                                }`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`mt-auto border-t py-2.5 px-3 text-xs ${
          darkMode
            ? 'bg-slate-900 border-slate-700 text-slate-200'
            : 'bg-white border-slate-200 text-slate-700'
        }`}
      >
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong>ISO Master Log Register</strong> • ISO 19650 BIM Information Management •{' '}
            <span>Developed by </span>
            <a
              href="https://github.com/mahmood815-webdev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sky-600 dark:text-sky-400 hover:underline"
            >
              mahmood815-webdev
            </a>{' '}
            © {new Date().getFullYear()}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpenSocial('github')}
              className={`group inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-slate-100 hover:bg-slate-100 hover:text-slate-950 hover:border-slate-100'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </button>

            <button
              type="button"
              onClick={() => handleOpenSocial('linkedin')}
              className={`group inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-600 text-sky-300 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]'
                  : 'bg-sky-50 border-sky-300 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110" />
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </button>

            <span
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                socialStatus.type === 'blocked'
                  ? darkMode
                    ? 'bg-amber-950/80 border-amber-700 text-amber-200'
                    : 'bg-amber-50 border-amber-300 text-amber-800'
                  : darkMode
                  ? 'bg-emerald-950/80 border-emerald-700 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  socialStatus.type === 'blocked' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              <span>{socialStatus.text}</span>
            </span>
          </div>
        </div>
      </footer>

      {/* ================= MODALS ================= */}

      {viewEntry && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-xl p-5 shadow-2xl border ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border-slate-700'
                : 'bg-white text-slate-800 border-slate-200'
            }`}
          >
            <div className="flex justify-between items-center border-b pb-2.5 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold">Document Record Details</h3>
              <button
                type="button"
                onClick={() => setViewEntry(null)}
                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Document ID:</span>
                <span className="col-span-2 font-bold text-sky-700 dark:text-sky-300">
                  {viewEntry.id}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Revision:</span>
                <span className="col-span-2 font-semibold">{viewEntry.rev}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Title:</span>
                <span className="col-span-2 font-semibold">{viewEntry.title}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Drawing No.:</span>
                <span className="col-span-2">{viewEntry.dwgNo}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">BOQ Reference:</span>
                <span className="col-span-2">{viewEntry.boqNo}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Discipline:</span>
                <span className="col-span-2">{viewEntry.discipline}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Status:</span>
                <span className="col-span-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(
                      viewEntry.status
                    )}`}
                  >
                    {normalizeStatusLabel(viewEntry.status)}
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-slate-500 dark:text-slate-400">Attached Link:</span>
                <span className="col-span-2 truncate">
                  {viewEntry.link ? (
                    <a
                      href={viewEntry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 dark:text-sky-400 underline"
                    >
                      {viewEntry.link}
                    </a>
                  ) : (
                    'No link attached'
                  )}
                </span>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewEntry;
                  setViewEntry(null);
                  openEditEntryModal(target);
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold cursor-pointer"
              >
                Edit Record
              </button>
              <button
                type="button"
                onClick={() => setViewEntry(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showHseModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-xl rounded-xl p-5 shadow-2xl border ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border-slate-700'
                : 'bg-white text-slate-800 border-slate-200'
            }`}
          >
            <div className="flex justify-between items-center border-b pb-2.5 mb-3 dark:border-slate-700">
              <div>
                <h3 className="text-base font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Construction HSE & ISO
                  Compliance Checklist
                </h3>
                <p
                  className={`text-xs mt-0.5 ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  ISO 45001 & ISO 19650 Project Management Controls • Verified: {checkedHseCount} of{' '}
                  {hseChecklist.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHseModal(false)}
                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              {hseChecklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleHseItem(item.id)}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                    item.checked
                      ? darkMode
                        ? 'bg-emerald-950/40 border-emerald-700 hover:bg-emerald-950/60'
                        : 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100/70'
                      : darkMode
                      ? 'bg-slate-800/80 border-slate-700 hover:bg-slate-800 hover:border-slate-500'
                      : 'bg-slate-50 border-slate-200 hover:bg-sky-50/60 hover:border-sky-300'
                  }`}
                >
                  <div className="mt-0.5 text-emerald-500 shrink-0">
                    {item.checked ? (
                      <CheckSquare className="w-4 h-4" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="font-semibold text-xs">{item.category}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded font-medium ${
                          darkMode
                            ? 'bg-slate-900 text-sky-300 border border-slate-700'
                            : 'bg-white text-sky-900 border border-sky-200'
                        }`}
                      >
                        {item.isoRef}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-0.5 ${
                        darkMode ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Compliance Rate: {Math.round((checkedHseCount / hseChecklist.length) * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setShowHseModal(false)}
                className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs cursor-pointer"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showProjectInfoModal && currentProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-xl p-5 shadow-2xl ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border border-slate-700'
                : 'bg-white text-slate-800'
            }`}
          >
            <div className="flex justify-between items-center border-b pb-2.5 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Info className="w-4 h-4 text-sky-500" /> Project Information
              </h3>
              <button
                type="button"
                onClick={() => setShowProjectInfoModal(false)}
                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Project Code:</span>
                <span className="col-span-2 font-bold text-sky-700 dark:text-sky-400">
                  {currentProject.id}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Project Title:</span>
                <span className="col-span-2 font-semibold">{currentProject.name}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Client / Employer:</span>
                <span className="col-span-2">{currentProject.client || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Lead Consultant:</span>
                <span className="col-span-2">{currentProject.consultant || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Main Contractor:</span>
                <span className="col-span-2">{currentProject.contractor || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1 border-b dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Site Location:</span>
                <span className="col-span-2">{currentProject.location || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1">
                <span className="text-slate-500 dark:text-slate-400">BIM Standard:</span>
                <span className="col-span-2 font-medium text-emerald-700 dark:text-emerald-300">
                  ISO 19650-1 & 19650-2 Compliant
                </span>
              </div>
            </div>
            <div className="mt-4 text-right">
              <button
                type="button"
                onClick={() => setShowProjectInfoModal(false)}
                className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-xl p-5 shadow-2xl ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border border-slate-700'
                : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-base font-bold mb-3">Create New Project</h3>
            <form onSubmit={handleAddProject} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Project Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="PRJ-2027"
                    value={newProj.id}
                    onChange={(e) => setNewProj({ ...newProj, id: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Site Location</label>
                  <input
                    type="text"
                    placeholder="Multan / Lahore"
                    value={newProj.location}
                    onChange={(e) => setNewProj({ ...newProj, location: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
              </div>
              <div>
                <label className="block mb-1 font-medium">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="4-Marla Commercial Plaza"
                  value={newProj.name}
                  onChange={(e) => setNewProj({ ...newProj, name: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Client Name</label>
                <input
                  type="text"
                  value={newProj.client}
                  onChange={(e) => setNewProj({ ...newProj, client: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Consultant</label>
                  <input
                    type="text"
                    value={newProj.consultant}
                    onChange={(e) => setNewProj({ ...newProj, consultant: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Contractor</label>
                  <input
                    type="text"
                    value={newProj.contractor}
                    onChange={(e) => setNewProj({ ...newProj, contractor: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewProjectModal(false)}
                  className={`px-3 py-1.5 rounded border cursor-pointer ${subtleBtnClass}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-semibold cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showNewEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-xl p-5 shadow-2xl ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border border-slate-700'
                : 'bg-white text-slate-800'
            }`}
          >
            <div className="flex justify-between items-center border-b pb-2 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold">
                {editingEntryId ? 'Edit Record / Submittal' : 'Add New Record / Submittal'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingEntryId(null);
                  setShowNewEntryModal(false);
                }}
                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEntry} className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block mb-1 font-medium">Register Type</label>
                  <select
                    value={entryForm.register}
                    onChange={(e) => setEntryForm({ ...entryForm, register: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  >
                    {registers
                      .filter((r) => r.code !== 'ALL')
                      .map((r) => (
                        <option key={r.code} value={r.code}>
                          {r.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-medium">Revision</label>
                  <input
                    type="text"
                    value={entryForm.rev}
                    onChange={(e) => setEntryForm({ ...entryForm, rev: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Document / Submittal Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Foundation Reinforcement Shop Drawing"
                  value={entryForm.title}
                  onChange={(e) => setEntryForm({ ...entryForm, title: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Drawing Number (Dwg No.)</label>
                  <input
                    type="text"
                    placeholder="e.g., DWG-ST-104"
                    value={entryForm.dwgNo}
                    onChange={(e) => setEntryForm({ ...entryForm, dwgNo: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">BOQ Reference (BOQ No.)</label>
                  <input
                    type="text"
                    placeholder="e.g., BOQ-03.2.1"
                    value={entryForm.boqNo}
                    onChange={(e) => setEntryForm({ ...entryForm, boqNo: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block mb-1 font-medium">Discipline</label>
                  <select
                    value={entryForm.discipline}
                    onChange={(e) => setEntryForm({ ...entryForm, discipline: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  >
                    {DISCIPLINE_OPTIONS.map((disc) => (
                      <option key={disc} value={disc}>
                        {disc}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-medium">Approval Status</label>
                  <select
                    value={entryForm.status}
                    onChange={(e) => setEntryForm({ ...entryForm, status: e.target.value })}
                    className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Document / Cloud Link (Google Drive, SharePoint, URL)
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={entryForm.link}
                  onChange={(e) => setEntryForm({ ...entryForm, link: e.target.value })}
                  className={`w-full px-2.5 py-1.5 rounded border ${inputClass}`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingEntryId(null);
                    setShowNewEntryModal(false);
                  }}
                  className={`px-3 py-1.5 rounded border cursor-pointer ${subtleBtnClass}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-semibold cursor-pointer"
                >
                  {editingEntryId ? 'Update Record' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showManageRegistersModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-xl p-5 shadow-2xl ${
              darkMode
                ? 'bg-slate-900 text-slate-100 border border-slate-700'
                : 'bg-white text-slate-800'
            }`}
          >
            <div className="flex justify-between items-center border-b pb-2 mb-3 dark:border-slate-700">
              <h3 className="text-base font-bold">Manage ISO Registers (Add / Remove)</h3>
              <button
                type="button"
                onClick={() => setShowManageRegistersModal(false)}
                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddRegister} className="flex gap-2 mb-4">
              <input
                type="text"
                required
                placeholder="Code (e.g. DWG)"
                maxLength={6}
                value={newRegCode}
                onChange={(e) => setNewRegCode(e.target.value)}
                className={`w-24 px-2.5 py-1.5 rounded border uppercase ${inputClass}`}
              />
              <input
                type="text"
                required
                placeholder="Register Name (e.g. Design Drawings)"
                value={newRegName}
                onChange={(e) => setNewRegName(e.target.value)}
                className={`flex-1 px-2.5 py-1.5 rounded border ${inputClass}`}
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            <div className="max-h-64 overflow-y-auto divide-y dark:divide-slate-800 border rounded-lg dark:border-slate-700">
              {registers
                .filter((r) => r.code !== 'ALL')
                .map((reg) => (
                  <div
                    key={reg.code}
                    className={`flex items-center justify-between px-3 py-2 transition-colors ${
                      darkMode ? 'hover:bg-slate-800' : 'hover:bg-sky-50/70'
                    }`}
                  >
                    <span>
                      <strong>{reg.code}</strong> — {reg.name}
                    </span>
                    {reg.code !== 'SUB' && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRegister(reg.code)}
                        className="text-rose-500 hover:text-rose-400 hover:underline text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </div>
                ))}
            </div>

            <div className="mt-4 text-right">
              <button
                type="button"
                onClick={() => setShowManageRegistersModal(false)}
                className={`px-4 py-1.5 rounded border font-semibold cursor-pointer ${subtleBtnClass}`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}