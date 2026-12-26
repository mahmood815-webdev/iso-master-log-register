import { useState, useRef } from 'react';
import { uploadSubmittalFiles } from '../utils/submittalTracker';

const STATUS_OPTIONS = [
  'Under Review',
  'Approved (Code A)',
  'Approved as Noted (Code B)',
  'Revise & Resubmit (Code C)',
  'Rejected (Code D)',
];

const FINAL_STATUSES = STATUS_OPTIONS.slice(1);

export default function SubmittalModal({
  initialRecord = null,
  isNewRevision = false,
  onSave,
  onClose,
}) {
  const fileInputRef = useRef(null);
  const nextRev = isNewRevision
    ? Number(initialRecord?.revision || 0) + 1
    : Number(initialRecord?.revision || 0);

  const [form, setForm] = useState({
    doc_id: initialRecord?.doc_id || 'PRJ-2026-CON-Z1-SUB-',
    register_type: initialRecord?.register_type || 'Submittals (SUB)',
    revision: nextRev,
    title: initialRecord?.title || '',
    description: initialRecord?.description || '',
    drawing_no: initialRecord?.drawing_no || '',
    boq_no: initialRecord?.boq_no || '',
    discipline: initialRecord?.discipline || 'Civil / Structure',
    status: isNewRevision ? 'Under Review' : initialRecord?.status || 'Under Review',
    submitted_date: isNewRevision
      ? new Date().toISOString().slice(0, 10)
      : initialRecord?.submitted_date || new Date().toISOString().slice(0, 10),
    final_date: isNewRevision ? '' : initialRecord?.final_date || '',
    sla_days: initialRecord?.sla_days || 14,
    cloud_link: initialRecord?.cloud_link || '',
  });

  const [existingAttachments, setExistingAttachments] = useState(
    isNewRevision ? [] : initialRecord?.attachments || []
  );
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  function handleChange(field, value) {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-populate Final Date when switching to a final approval status
      if (field === 'status' && FINAL_STATUSES.includes(value) && !updated.final_date) {
        updated.final_date = new Date().toISOString().slice(0, 10);
      }
      return updated;
    });
  }

  function handleFilePick(e) {
    const files = Array.from(e.target.files || []);
    if (files.length) {
      setSelectedFiles((prev) => [...prev, ...files]);
    }
    e.target.value = '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    try {
      let newUploads = [];
      if (selectedFiles.length > 0) {
        newUploads = await uploadSubmittalFiles(form.doc_id, form.revision, selectedFiles);
      }

      const payload = {
        ...form,
        final_date: form.final_date || null,
        sla_days: Number(form.sla_days) || 14,
        parent_doc_id: form.doc_id,
        is_latest: true,
        attachments: [...existingAttachments, ...newUploads],
      };

      await onSave(payload, { isNewRevision, previousId: initialRecord?.id });
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Could not save submittal record.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: 16 }}>
      <form
        onSubmit={handleSubmit}
        style={{ background: '#fff', color: '#0f172a', borderRadius: 12, width: '100%', maxWidth: 580, maxHeight: '90vh', overflowY: 'auto', padding: 24, boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>
            {isNewRevision
              ? `New Revision (Rev ${form.revision}) — ${form.doc_id}`
              : initialRecord
              ? 'Edit Record / Submittal'
              : 'Add New Record / Submittal'}
          </h3>
          <button type="button" onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 18, cursor: 'pointer' }}>✕</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 12, marginBottom: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            DOC ID
            <input
              type="text"
              required
              disabled={isNewRevision}
              value={form.doc_id}
              onChange={(e) => handleChange('doc_id', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Revision
            <input
              type="text"
              readOnly
              value={`Rev ${form.revision}`}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', background: '#f1f5f9', boxSizing: 'border-box' }}
            />
          </label>
        </div>

        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 12 }}>
          Document / Submittal Title *
          <input
            type="text"
            required
            placeholder="e.g., Foundation Reinforcement Shop Drawing"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
          />
        </label>

        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 12 }}>
          Description / Scope Notes
          <textarea
            rows={3}
            placeholder="Enter submittal details, specification reference, or consultant comments..."
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box', resize: 'vertical' }}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Drawing No.
            <input
              type="text"
              value={form.drawing_no}
              onChange={(e) => handleChange('drawing_no', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            BOQ Reference
            <input
              type="text"
              value={form.boq_no}
              onChange={(e) => handleChange('boq_no', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px', gap: 12, marginBottom: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Submitted Date
            <input
              type="date"
              required
              value={form.submitted_date}
              onChange={(e) => handleChange('submitted_date', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Final Decision Date
            <input
              type="date"
              value={form.final_date}
              onChange={(e) => handleChange('final_date', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            SLA (Days)
            <input
              type="number"
              min={1}
              value={form.sla_days}
              onChange={(e) => handleChange('sla_days', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Discipline
            <input
              type="text"
              value={form.discipline}
              onChange={(e) => handleChange('discipline', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </label>
          <label style={{ fontSize: 12, fontWeight: 600 }}>
            Approval Status
            <select
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </label>
        </div>

        {/* Add Files Button */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600 }}>Attached Files (PDF, DWG, XLSX, Images)</span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #0284c7', background: '#e0f2fe', color: '#0369a1', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}
            >
              + Add Files
            </button>
          </div>
          <input ref={fileInputRef} type="file" multiple hidden onChange={handleFilePick} />

          {(existingAttachments.length > 0 || selectedFiles.length > 0) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              {existingAttachments.map((file, i) => (
                <span key={`old-${i}`} style={{ fontSize: 12, padding: '4px 8px', borderRadius: 6, background: '#f1f5f9', border: '1px solid #cbd5e1' }}>
                  {file.name}
                </span>
              ))}
              {selectedFiles.map((file, i) => (
                <span key={`new-${i}`} style={{ fontSize: 12, padding: '4px 8px', borderRadius: 6, background: '#dbeafe', color: '#1e3a8a', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {file.name}
                  <button
                    type="button"
                    onClick={() => setSelectedFiles((prev) => prev.filter((_, idx) => idx !== i))}
                    style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#1e3a8a', padding: 0 }}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 16 }}>
          Document / Cloud Link (Google Drive, SharePoint, URL)
          <input
            type="url"
            placeholder="https://drive.google.com/..."
            value={form.cloud_link}
            onChange={(e) => handleChange('cloud_link', e.target.value)}
            style={{ width: '100%', marginTop: 4, padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
          />
        </label>

        {errorMsg && <p style={{ color: '#dc2626', fontSize: 13, marginBottom: 12 }}>{errorMsg}</p>}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" onClick={onClose} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>
            Cancel
          </button>
          <button type="submit" disabled={saving} style={{ padding: '8px 18px', borderRadius: 6, border: 'none', background: '#0284c7', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            {saving ? 'Uploading & Saving...' : isNewRevision ? 'Save New Revision' : 'Save Record'}
          </button>
        </div>
      </form>
    </div>
  );
}