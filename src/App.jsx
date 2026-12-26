import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  Code2,
  Briefcase,
  Pencil,
  Eye,
  Download,
  Paperclip,
  GitBranch,
  Clock,
  Upload
} from 'lucide-react';
import { supabase } from './supabaseClient';
import { getTurnaroundInfo, openSubmittalFile } from './utils/submittalTracker';
import SubmittalModal from './components/SubmittalModal';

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
  'Revise & Resubmit (Code C)',
  'Action Required (Code C)',
  'Rejected (Code D)'
];

const DISCIPLINE_OPTIONS = [
  'Civil / Structure',
  'Civil / Architecture',
  'Architecture',
  'Mechanical / HVAC',
  'Electrical / MEP',
  'QA / QC',
  'HSE / Safety'
];

const DEFAULT_HSE_CHECKLIST = [
  {
    id: 's1',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'PPE',
    label: 'Full PPE compliance verified (Hard hats, Hi-Vis, Steel-toe boots, Eye protection)',
    checked: true
  },
  {
    id: 's2',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'Briefing',
    label: 'Morning Toolbox Talk (TBT) conducted & signed by all site supervisors',
    checked: true
  },
  {
    id: 's3',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'Scaffolding',
    label: 'Scaffolding green-tagged & edge protection / fall arrest systems inspected',
    checked: true
  },
  {
    id: 's4',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'Excavation',
    label: 'Excavation shoring, trench barriers & underground utility permits checked',
    checked: true
  },
  {
    id: 's5',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'Lifting',
    label: 'Tower crane / lifting gear daily pre-use inspection & banksman assigned',
    checked: true
  },
  {
    id: 's6',
    isoRef: 'ISO 45001 / UK HSE',
    category: 'Electrical',
    label: 'Temporary electrical DB boards ELCB tested & fire extinguishers accessible',
    checked: true
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 'PRJ-2026',
    name: 'COMMERCIAL HIGH-RISE TOWER & INFRASTRUCTURE',
    client: 'mahmood815-webdev',
    consultant: 'mahmood815-webdev',
    contractor: 'Apex Global Construction Ltd.',
    location: 'Alipur, Pakistan',
    startDate: '2026-01-15'
  }
];

function normalizeStatusLabel(status) {
  if (!status) return 'Under Review';
  if (status === 'Approved (Code B)') return 'Approved as Noted (Code B)';
  return status;
}

function parseRevNumber(revVal) {
  if (typeof revVal === 'number' && !Number.isNaN(revVal)) return revVal;
  const match = String(revVal || '0').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function normalizeAttachments(row) {
  if (Array.isArray(row.attachments) && row.attachments.length > 0) {
    return row.attachments;
  }
  if (row.attachment && typeof row.attachment === 'object' && row.attachment.name) {
    return [row.attachment];
  }
  return [];
}

function normalizeRow(row, fallbackProjectId = 'PRJ-2026') {
  const revNum = parseRevNumber(row.revision ?? row.rev ?? 0);
  const docCode = row.doc_id || row.id || 'PRJ-2026-CON-Z1-SUB-0001';
  const disciplines = Array.isArray(row.disciplines) ? row.disciplines.join(' / ') : '';

  return {
    id: row.id ? `${row.id}-r${revNum}` : `${docCode}-r${revNum}`,
    doc_id: docCode,
    project_id: row.project_id || fallbackProjectId,
    register_type: row.register_type || row.register || 'SUB',
    revision: revNum,
    is_latest: row.is_latest !== false,
    title: row.title || '',
    description: row.description || row.itemDescription || row.comments || '',
    drawing_no: row.drawing_no || row.drawingNo || row.dwgNo || 'N/A',
    boq_no: row.boq_no || row.boqRef || row.boqNo || 'N/A',
    discipline: row.discipline || disciplines || 'Civil / Structure',
    submitted_date: row.submitted_date || row.date || '',
    final_date: row.final_date || '',
    sla_days: Number(row.sla_days || 14),
    status: normalizeStatusLabel(row.status),
    cloud_link: row.cloud_link || row.link || '',
    attachments: normalizeAttachments(row)
  };
}

const INITIAL_ENTRIES = [
  normalizeRow({
    id: 'PRJ-2026-CON-Z1-SUB-0001',
    rev: 'Rev 0',
    date: '2026-11-10',
    title: 'Substation Foundation Reinforcement Shop Drawing & Bar Bending Schedule',
    disciplines: ['Civil', 'Structure'],
    status: 'Approved (Code A)',
    drawingNo: 'DWG-ST-104',
    boqRef: 'BOQ-03.2.1',
    itemDescription: 'Complete reinforcement detailing for Grade C40 concrete raft foundation.',
    attachment: { name: 'DWG-ST-104_Rev0.pdf', size: '4.20 MB', url: '' }
  }),
  normalizeRow({
    id: 'PRJ-2026-CON-Z2-SUB-0002',
    rev: 'Rev 1',
    date: '2026-11-12',
    title: 'Main LV Switchgear & Distribution Board Technical Submittal',
    disciplines: ['Electrical'],
    status: 'Approved as Noted (Code B)',
    drawingNo: 'DWG-EL-209',
    boqRef: 'BOQ-16.1.4',
    itemDescription: '4000A Form 4B Type 2 main low-voltage switchgear assembly.'
  }),
  normalizeRow({
    id: 'PRJ-2026-CON-Z1-SUB-0003',
    rev: 'Rev 0',
    date: '2026-11-14',
    title: 'Chilled Water Primary Pumps & Vibration Isolators Submittal',
    disciplines: ['HVAC', 'Plumbing & Drainage'],
    status: 'Under Review',
    drawingNo: 'DWG-HV-302',
    boqRef: 'BOQ-15.4.2',
    itemDescription: 'Duty/Standby end-suction centrifugal chilled water pumps.'
  })
];

function escapeCsvCell(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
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

const SOCIAL_PROFILES = {
  github: { label: 'GitHub', url: 'https://github.com/mahmood815-webdev' },
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mahmood815webdev/' }
};

export default function App() {
  const backupInputRef = useRef(null);
  const todayStr = new Date().toISOString().split('T')[0];

  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState('Alipur, Pakistan • 24°C Partly Cloudy');
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [showAllRevisions, setShowAllRevisions] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  const [projects, setProjects] = useState(() => readStorage('iso_projects', DEFAULT_PROJECTS));
  const [selectedProjectId, setSelectedProjectId] = useState(
    () => readStorage('iso_projects', DEFAULT_PROJECTS)[0]?.id || 'PRJ-2026'
  );
  const [registers, setRegisters] = useState(() => readStorage('iso_registers', DEFAULT_REGISTERS));
  const [activeRegister, setActiveRegister] = useState('SUB');
  const [entries, setEntries] = useState(() =>
    readStorage('iso_entries', INITIAL_ENTRIES).map((r) => normalizeRow(r))
  );
  const [hseChecklist, setHseChecklist] = useState(() =>
    readStorage('iso_hse_checklist', DEFAULT_HSE_CHECKLIST)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [disciplineFilter, setDisciplineFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isNewRevision, setIsNewRevision] = useState(false);

  const [showHseModal, setShowHseModal] = useState(false);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showProjectInfoModal, setShowProjectInfoModal] = useState(false);
  const [showManageRegistersModal, setShowManageRegistersModal] = useState(false);
  const [viewEntry, setViewEntry] = useState(null);

  const [newProj, setNewProj] = useState({
    id: '',
    name: '',
    client: '',
    consultant: '',
    contractor: '',
    location: ''
  });
  const [newRegCode, setNewRegCode] = useState('');
  const [newRegName, setNewRegName] = useState('');

  const fetchLogs = useCallback(async () => {
    if (!supabase?.from) return;
    try {
      const { data, error } = await supabase
        .from('logs')
        .select('*')
        .order('created_at', { ascending: false });
      if (error || !Array.isArray(data) || data.length === 0) return;
      setEntries(data.map((r) => normalizeRow(r)));
    } catch {
      // Keep localStorage fallback
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  useEffect(() => {
    try { localStorage.setItem('iso_projects', JSON.stringify(projects)); } catch {}
  }, [projects]);
  useEffect(() => {
    try { localStorage.setItem('iso_registers', JSON.stringify(registers)); } catch {}
  }, [registers]);
  useEffect(() => {
    try { localStorage.setItem('iso_entries', JSON.stringify(entries)); } catch {}
  }, [entries]);
  useEffect(() => {
    try { localStorage.setItem('iso_hse_checklist', JSON.stringify(hseChecklist)); } catch {}
  }, [hseChecklist]);

  const handleImportBackupJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const sourceProjects = Array.isArray(parsed.projectsList) ? parsed.projectsList : [];
        const code = sourceProjects[0]?.projectCode || 'PRJ-2026';

        if (sourceProjects.length > 0) {
          const mappedProjects = sourceProjects.map((p) => ({
            id: p.projectCode || 'PRJ-2026',
            name: p.projectName || 'COMMERCIAL HIGH-RISE TOWER & INFRASTRUCTURE',
            client: p.client || '',
            consultant: p.consultant || '',
            contractor: p.contractor || '',
            location: p.location || 'Alipur, Pakistan',
            startDate: todayStr
          }));
          setProjects(mappedProjects);
          setSelectedProjectId(mappedProjects[0].id);
        }

        if (Array.isArray(parsed.dailySafetyChecklist?.items)) {
          setHseChecklist(
            parsed.dailySafetyChecklist.items.map((item) => ({
              id: item.id,
              isoRef: parsed.siteSafetyWeather?.ukStandard || 'ISO 45001:2018',
              category: 'Site Safety',
              label: item.label,
              checked: Boolean(item.checked)
            }))
          );
        }

        if (Array.isArray(parsed.entries)) {
          const normalized = parsed.entries.map((entry) => normalizeRow(entry, code));
          setEntries(normalized);
          setSyncMessage(`Imported ${normalized.length} records from ${file.name}.`);
        }
      } catch {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const checkedHseCount = hseChecklist.filter((item) => item.checked).length;

  const subtleBtnClass = darkMode
    ? 'bg-slate-800/90 border-slate-600 text-slate-100 hover:bg-slate-700'
    : 'bg-white border-slate-300 text-slate-800 hover:bg-sky-50';
  const editBtnClass = darkMode
    ? 'bg-sky-950 border-sky-500 text-sky-100 hover:bg-sky-700'
    : 'bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-600 hover:text-white';
  const inputClass = darkMode
    ? 'bg-slate-800/90 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-sky-400'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-sky-600';

  const handleOpenSocial = (key) => {
    const profile = SOCIAL_PROFILES[key];
    if (profile) window.open(profile.url, '_blank', 'noopener,noreferrer');
  };

  const toggleHseItem = (id) => {
    setHseChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const code = newProj.id.trim().toUpperCase();
    if (!code || !newProj.name.trim()) return;
    if (projects.some((p) => p.id === code)) return alert('Project code already exists.');
    const created = { ...newProj, id: code, name: newProj.name.trim().toUpperCase(), startDate: todayStr };
    setProjects((prev) => [...prev, created]);
    setSelectedProjectId(code);
    setNewProj({ id: '', name: '', client: '', consultant: '', contractor: '', location: '' });
    setShowNewProjectModal(false);
  };

  const handleDeleteProject = () => {
    if (projects.length <= 1) return alert('At least one active project is required.');
    if (window.confirm(`Delete project ${selectedProjectId}?`)) {
      const updated = projects.filter((p) => p.id !== selectedProjectId);
      setProjects(updated);
      setSelectedProjectId(updated[0].id);
    }
  };

  const openCreateModal = () => {
    const regCode = activeRegister === 'ALL' ? 'SUB' : activeRegister;
    const count =
      entries.filter((e) => e.project_id === selectedProjectId && e.register_type === regCode).length + 1;
    setIsNewRevision(false);
    setSelectedRecord({
      doc_id: `${selectedProjectId}-CON-Z1-${regCode}-${String(count).padStart(4, '0')}`,
      register_type: regCode,
      revision: 0,
      discipline: disciplineFilter === 'All' ? 'Civil / Structure' : disciplineFilter,
      status: 'Under Review',
      submitted_date: todayStr,
      sla_days: 14,
      attachments: []
    });
    setModalOpen(true);
  };

  const openEditModal = (row) => {
    setIsNewRevision(false);
    setSelectedRecord(row);
    setModalOpen(true);
  };

  const openRevisionModal = (row) => {
    setIsNewRevision(true);
    setSelectedRecord(row);
    setModalOpen(true);
  };

  async function handleSaveSubmittal(payload, { isNewRevision: revMode, previousId }) {
    const recordWithProject = normalizeRow({
      ...payload,
      project_id: selectedProjectId,
      id: `${payload.doc_id}-r${payload.revision}-${Date.now()}`
    });

    if (supabase?.from) {
      try {
        if (revMode && previousId) {
          await supabase.from('logs').update({ is_latest: false }).eq('id', previousId);
          const { error } = await supabase.from('logs').insert([recordWithProject]);
          if (error) throw error;
        } else if (previousId) {
          const { error } = await supabase.from('logs').update(recordWithProject).eq('id', previousId);
          if (error) throw error;
        } else {
          const { error } = await supabase.from('logs').insert([recordWithProject]);
          if (error) throw error;
        }
        await fetchLogs();
        setSyncMessage('Saved to Supabase logs.');
        return;
      } catch {
        setSyncMessage('Saved locally (Supabase sync unavailable).');
      }
    }

    setEntries((prev) => {
      if (revMode && previousId) {
        return [
          recordWithProject,
          ...prev.map((item) => (item.id === previousId ? { ...item, is_latest: false } : item))
        ];
      }
      if (previousId) {
        return prev.map((item) => (item.id === previousId ? recordWithProject : item));
      }
      return [recordWithProject, ...prev];
    });
  }

  const handleDeleteEntry = async (id) => {
    if (!window.confirm('Delete this document record?')) return;
    if (supabase?.from) {
      try { await supabase.from('logs').delete().eq('id', id); } catch {}
    }
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLogout = async () => {
    try { if (supabase?.auth) await supabase.auth.signOut(); } catch {}
    alert('Session Saved & Logged Out');
  };

  const handleAddRegister = (e) => {
    e.preventDefault();
    const code = newRegCode.toUpperCase().trim();
    if (!code || !newRegName.trim()) return;
    if (registers.some((r) => r.code === code)) return alert('This register code already exists.');
    setRegisters((prev) => [...prev, { code, name: `${newRegName.trim()} (${code})` }]);
    setNewRegCode('');
    setNewRegName('');
  };

  const handleRemoveRegister = (code) => {
    if (code === 'ALL' || code === 'SUB') return alert('Core registers cannot be removed.');
    setRegisters((prev) => prev.filter((r) => r.code !== code));
    if (activeRegister === code) setActiveRegister('ALL');
  };

  const projectEntries = entries.filter((e) => e.project_id === selectedProjectId);

  const filteredEntries = projectEntries.filter((row) => {
    if (!showAllRevisions && row.is_latest === false) return false;
    const matchesReg = activeRegister === 'ALL' || row.register_type === activeRegister;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      row.doc_id.toLowerCase().includes(q) ||
      row.title.toLowerCase().includes(q) ||
      row.description.toLowerCase().includes(q) ||
      row.drawing_no.toLowerCase().includes(q) ||
      row.boq_no.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || normalizeStatusLabel(row.status) === statusFilter;
    const matchesDisc = disciplineFilter === 'All' || row.discipline === disciplineFilter;
    return matchesReg && matchesSearch && matchesStatus && matchesDisc;
  });

  const handleExportCsv = () => {
    if (!filteredEntries.length) return alert('No records available to export.');
    const headers = [
      'DOC ID', 'Rev', 'Latest', 'Title', 'Description', 'Drawing No.', 'BOQ Ref',
      'Discipline', 'Submitted', 'Final Date', 'SLA Days', 'Tracker', 'Status', 'Files', 'Link'
    ];
    const csvRows = filteredEntries.map((row) => {
      const tracker = getTurnaroundInfo(row);
      return [
        row.doc_id, `Rev ${row.revision}`, row.is_latest ? 'Yes' : 'No', row.title,
        row.description, row.drawing_no, row.boq_no, row.discipline, row.submitted_date,
        row.final_date, row.sla_days, tracker.label, row.status,
        (row.attachments || []).map((f) => f.name).join(' | '), row.cloud_link
      ].map(escapeCsvCell);
    });
    const csv = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...csvRows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedProjectId}-${activeRegister}-Tracker-${todayStr}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const latestEntries = projectEntries.filter((e) => e.is_latest !== false);
  const codeACount = latestEntries.filter((e) => normalizeStatusLabel(e.status) === 'Approved (Code A)').length;
  const reviewCount = latestEntries.filter((e) => normalizeStatusLabel(e.status) === 'Under Review').length;
  const overdueCount = latestEntries.filter((e) => getTurnaroundInfo(e).isOverdue).length;
  const totalCount = latestEntries.length || 1;

  return (
    <div className={`min-h-screen flex flex-col text-[12.5px] ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      <header className={`sticky top-0 z-30 border-b ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="max-w-[1600px] mx-auto px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-600 to-blue-800 text-white font-bold flex items-center justify-center text-sm">M!</div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm">mahmood815-webdev</span>
                <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 font-semibold text-[11px]">{selectedProjectId}</span>
              </div>
              <p className="text-[11px] opacity-75">ISO 19650 BIM & Construction Document Control System</p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs">
            <Calendar className="w-3.5 h-3.5 text-sky-500" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span className="opacity-40">|</span>
            {isEditingLocation ? (
              <div className="flex items-center gap-1">
                <input value={location} onChange={(e) => setLocation(e.target.value)} className="px-1.5 py-0.5 rounded border text-slate-900 w-40" />
                <button type="button" onClick={() => setIsEditingLocation(false)} className="px-2 py-0.5 bg-sky-600 text-white rounded">Save</button>
              </div>
            ) : (
              <button type="button" onClick={() => setIsEditingLocation(true)} className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{location}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={() => backupInputRef.current?.click()} className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${subtleBtnClass}`}>
              <Upload className="w-3.5 h-3.5 text-sky-500" /> Import JSON
            </button>
            <input ref={backupInputRef} type="file" accept=".json,application/json" onChange={handleImportBackupJson} className="hidden" />
            <button type="button" onClick={() => handleOpenSocial('github')} className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${subtleBtnClass}`}>
              <Code2 className="w-3.5 h-3.5" /> GitHub
            </button>
            <button type="button" onClick={() => handleOpenSocial('linkedin')} className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${subtleBtnClass}`}>
              <Briefcase className="w-3.5 h-3.5" /> LinkedIn
            </button>
            <button type="button" onClick={() => setDarkMode(!darkMode)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-semibold ${subtleBtnClass}`}>
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
            <button type="button" onClick={() => setShowHseModal(true)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" /> HSE {checkedHseCount}/{hseChecklist.length}
            </button>
            <button type="button" onClick={handleLogout} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border ${subtleBtnClass}`}>
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        <div className={`border-t px-3 py-1.5 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <select value={selectedProjectId} onChange={(e) => setSelectedProjectId(e.target.value)} className={`px-2.5 py-1.5 rounded-lg font-semibold border ${inputClass}`}>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.id} — {p.name}</option>)}
              </select>
              <button type="button" onClick={() => setShowNewProjectModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border ${subtleBtnClass}`}>
                <Plus className="w-3.5 h-3.5 text-sky-500" /> New Project
              </button>
              <button type="button" onClick={() => setShowProjectInfoModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border ${subtleBtnClass}`}>
                <Info className="w-3.5 h-3.5 text-sky-500" /> Info
              </button>
              <button type="button" onClick={handleDeleteProject} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-rose-600 ${subtleBtnClass}`}>
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              {syncMessage && <span className="text-[11px] text-sky-600 mr-1">{syncMessage}</span>}
              <button type="button" onClick={() => setShowAllRevisions((v) => !v)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border ${subtleBtnClass}`}>
                <GitBranch className="w-3.5 h-3.5 text-indigo-500" /> {showAllRevisions ? 'Latest Only' : 'All Revisions'}
              </button>
              <button type="button" onClick={() => setShowManageRegistersModal(true)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border ${subtleBtnClass}`}>
                <Layers className="w-3.5 h-3.5 text-amber-500" /> Manage Registers (+/-)
              </button>
              <button type="button" onClick={openCreateModal} className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-sky-600 hover:bg-sky-500 text-white">
                <Plus className="w-3.5 h-3.5" /> New {activeRegister === 'ALL' ? 'SUB' : activeRegister} Entry
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 py-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <aside className={`lg:col-span-3 xl:col-span-2 rounded-xl border p-2.5 h-fit ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200 dark:border-slate-700">
            <span className="font-bold uppercase text-[11px]">Registers ({registers.length - 1})</span>
            <button type="button" onClick={() => setShowManageRegistersModal(true)} className="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[11px] font-semibold">+ Add</button>
          </div>
          <select value={activeRegister} onChange={(e) => setActiveRegister(e.target.value)} className={`w-full mb-2 px-2 py-1.5 rounded-lg border text-xs ${inputClass}`}>
            {registers.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
          </select>
          <div className="space-y-1 max-h-[420px] overflow-y-auto">
            {registers.map((reg) => {
              const count = reg.code === 'ALL' ? latestEntries.length : latestEntries.filter((e) => e.register_type === reg.code).length;
              const active = activeRegister === reg.code;
              return (
                <button key={reg.code} type="button" onClick={() => setActiveRegister(reg.code)} className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-left text-xs ${active ? 'bg-sky-600 text-white font-semibold' : subtleBtnClass}`}>
                  <span className="truncate">{reg.name}</span>
                  <span className="ml-2 px-1.5 py-0.5 rounded bg-black/10 text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="lg:col-span-9 xl:col-span-10 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="text-[11px] opacity-70">Latest Submittals</div>
              <div className="text-lg font-bold">{latestEntries.length}</div>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="text-[11px] opacity-70">Approved (Code A)</div>
              <div className="text-lg font-bold text-emerald-600">{Math.round((codeACount / totalCount) * 100)}% ({codeACount})</div>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="text-[11px] opacity-70">Under Review</div>
              <div className="text-lg font-bold text-amber-600">{reviewCount}</div>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
              <div className="text-[11px] opacity-70">Overdue (more than SLA)</div>
              <div className="text-lg font-bold text-rose-600">{overdueCount}</div>
            </div>
          </div>

          <div className={`p-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative min-w-[220px] flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
                <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search Doc ID, title, description, DWG..." className={`w-full pl-8 pr-2.5 py-1.5 rounded-lg border text-xs ${inputClass}`} />
              </div>
              <select value={disciplineFilter} onChange={(e) => setDisciplineFilter(e.target.value)} className={`px-2 py-1.5 rounded-lg border text-xs ${inputClass}`}>
                <option value="All">All Disciplines</option>
                {DISCIPLINE_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`px-2 py-1.5 rounded-lg border text-xs ${inputClass}`}>
                <option value="All">All Statuses</option>
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button type="button" onClick={handleExportCsv} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs">
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>

          <div className={`rounded-xl border overflow-x-auto ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`border-b text-[11px] uppercase ${darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                  <th className="py-2.5 px-3">DOC ID & Rev</th>
                  <th className="py-2.5 px-3">Title & Description</th>
                  <th className="py-2.5 px-3">Discipline</th>
                  <th className="py-2.5 px-3">Submitted / Final</th>
                  <th className="py-2.5 px-3">Days Tracker</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Files</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.length === 0 ? (
                  <tr><td colSpan={8} className="py-8 text-center opacity-70">No submittal records match the current filter.</td></tr>
                ) : (
                  filteredEntries.map((row) => {
                    const tracker = getTurnaroundInfo(row);
                    return (
                      <tr key={row.id} className={`border-b align-top ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-mono font-semibold text-xs">{row.doc_id}</div>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-semibold">Rev {row.revision}</span>
                            {row.is_latest && <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 text-[10px] font-semibold">Latest</span>}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 max-w-md">
                          <div className="font-semibold">{row.title}</div>
                          {row.description && <p className="text-[11px] opacity-75 mt-0.5 line-clamp-2">{row.description}</p>}
                          <div className="text-[11px] opacity-60 mt-1">DWG: {row.drawing_no} • BOQ: {row.boq_no}</div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{row.discipline}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-[11px]">
                          <div>Sub: {row.submitted_date || '—'}</div>
                          <div>Final: {row.final_date || 'Pending'}</div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span style={{ background: tracker.isFinal ? '#dcfce7' : tracker.isOverdue ? '#fee2e2' : '#fef3c7', color: tracker.isFinal ? '#166534' : tracker.isOverdue ? '#991b1b' : '#92400e' }} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold">
                            <Clock className="w-3 h-3" /> {tracker.label}
                          </span>
                          <div className="text-[10px] opacity-60 mt-0.5">SLA: {row.sla_days || 14}d</div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${getStatusBadgeClass(row.status)}`}>
                            {normalizeStatusLabel(row.status)}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-[11px]">
                          {(row.attachments || []).map((file, idx) => (
                            <button key={`${file.path || file.name}-${idx}`} type="button" onClick={() => openSubmittalFile(file.path)} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#0284c7', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>
                              <Paperclip className="w-3 h-3 shrink-0" />
                              <span className="truncate max-w-[140px]">{file.name}</span>
                            </button>
                          ))}
                          {row.cloud_link && (
                            <a href={row.cloud_link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-sky-600 hover:underline mt-0.5">
                              Link <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-1">
                            <button type="button" onClick={() => setViewEntry(row)} className={`p-1.5 rounded border ${subtleBtnClass}`} title="View"><Eye className="w-3.5 h-3.5" /></button>
                            <button type="button" onClick={() => openEditModal(row)} className={`p-1.5 rounded border ${editBtnClass}`} title="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                            <button type="button" onClick={() => openRevisionModal(row)} className="px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold" title="Create Next Revision">+ Rev</button>
                            <button type="button" onClick={() => handleDeleteEntry(row.id)} className={`p-1.5 rounded border text-rose-600 ${subtleBtnClass}`} title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {modalOpen && (
        <SubmittalModal
          initialRecord={selectedRecord}
          isNewRevision={isNewRevision}
          onSave={handleSaveSubmittal}
          onClose={() => {
            setModalOpen(false);
            setSelectedRecord(null);
            setIsNewRevision(false);
          }}
        />
      )}

      {viewEntry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className={`w-full max-w-lg rounded-xl border p-4 space-y-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold">{viewEntry.doc_id} (Rev {viewEntry.revision})</h3>
              <button type="button" onClick={() => setViewEntry(null)}><X className="w-4 h-4" /></button>
            </div>
            <p className="font-semibold">{viewEntry.title}</p>
            <p className="text-xs opacity-80">{viewEntry.description || 'No description provided.'}</p>
            <div className="text-xs space-y-1 pt-1">
              <div>Discipline: {viewEntry.discipline}</div>
              <div>Submitted: {viewEntry.submitted_date || '—'} | Final: {viewEntry.final_date || 'Pending'}</div>
              <div>Tracker: {getTurnaroundInfo(viewEntry).label} (SLA: {viewEntry.sla_days || 14}d)</div>
              <div>Status: {normalizeStatusLabel(viewEntry.status)}</div>
            </div>
          </div>
        </div>
      )}

      {showProjectInfoModal && currentProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className={`w-full max-w-md rounded-xl border p-4 space-y-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold">{currentProject.id} — Project Info</h3>
              <button type="button" onClick={() => setShowProjectInfoModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <p className="font-semibold">{currentProject.name}</p>
            <div className="text-xs space-y-1">
              <div>Client: {currentProject.client}</div>
              <div>Consultant: {currentProject.consultant}</div>
              <div>Contractor: {currentProject.contractor}</div>
              <div>Location: {currentProject.location}</div>
            </div>
          </div>
        </div>
      )}

      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <form onSubmit={handleAddProject} className={`w-full max-w-md rounded-xl border p-4 space-y-2.5 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold">Create New Project</h3>
              <button type="button" onClick={() => setShowNewProjectModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Project Code (e.g., PRJ-2027)" value={newProj.id} onChange={(e) => setNewProj((p) => ({ ...p, id: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <input required placeholder="Project Name" value={newProj.name} onChange={(e) => setNewProj((p) => ({ ...p, name: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <input placeholder="Client" value={newProj.client} onChange={(e) => setNewProj((p) => ({ ...p, client: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <input placeholder="Consultant" value={newProj.consultant} onChange={(e) => setNewProj((p) => ({ ...p, consultant: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <input placeholder="Contractor" value={newProj.contractor} onChange={(e) => setNewProj((p) => ({ ...p, contractor: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <input placeholder="Location" value={newProj.location} onChange={(e) => setNewProj((p) => ({ ...p, location: e.target.value }))} className={`w-full px-2.5 py-1.5 rounded-lg border ${inputClass}`} />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowNewProjectModal(false)} className={`px-3 py-1.5 rounded-lg border ${subtleBtnClass}`}>Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded-lg bg-sky-600 text-white font-semibold">Create</button>
            </div>
          </form>
        </div>
      )}

      {showManageRegistersModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className={`w-full max-w-md rounded-xl border p-4 space-y-3 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold">Manage Registers</h3>
              <button type="button" onClick={() => setShowManageRegistersModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAddRegister} className="flex gap-2">
              <input placeholder="Code (e.g. QA)" value={newRegCode} onChange={(e) => setNewRegCode(e.target.value)} className={`w-24 px-2 py-1.5 rounded-lg border ${inputClass}`} />
              <input placeholder="Register Name" value={newRegName} onChange={(e) => setNewRegName(e.target.value)} className={`flex-1 px-2 py-1.5 rounded-lg border ${inputClass}`} />
              <button type="submit" className="px-3 py-1.5 rounded-lg bg-sky-600 text-white font-semibold">Add</button>
            </form>
            <div className="max-h-60 overflow-y-auto space-y-1">
              {registers.map((r) => (
                <div key={r.code} className="flex items-center justify-between px-2 py-1 rounded border text-xs">
                  <span>{r.name}</span>
                  {r.code !== 'ALL' && r.code !== 'SUB' && (
                    <button type="button" onClick={() => handleRemoveRegister(r.code)} className="text-rose-600">Remove</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showHseModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
          <div className={`w-full max-w-lg rounded-xl border p-4 space-y-2.5 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold">ISO 45001 / 19650 HSE Checklist ({checkedHseCount}/{hseChecklist.length})</h3>
              <button type="button" onClick={() => setShowHseModal(false)}><X className="w-4 h-4" /></button>
            </div>
            {hseChecklist.map((item) => (
              <label key={item.id} className="flex items-start gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={item.checked} onChange={() => toggleHseItem(item.id)} className="mt-0.5" />
                <span><strong>{item.isoRef}</strong> — {item.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}