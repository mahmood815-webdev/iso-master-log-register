import { supabase } from '../supabaseClient';

const FINAL_STATUSES = [
  'Approved (Code A)',
  'Approved as Noted (Code B)',
  'Revise & Resubmit (Code C)',
  'Action Required (Code C)',
  'Rejected (Code D)',
];

export function getTurnaroundInfo(record) {
  const startStr = record?.submitted_date || record?.date;
  if (!startStr) {
    return { days: null, label: '—', isFinal: false, isOverdue: false };
  }

  const start = new Date(`${startStr}T00:00:00`);
  if (Number.isNaN(start.getTime())) {
    return { days: null, label: '—', isFinal: false, isOverdue: false };
  }

  const isFinal = FINAL_STATUSES.includes(record.status) || Boolean(record.final_date);
  const end = record.final_date ? new Date(`${record.final_date}T00:00:00`) : new Date();
  end.setHours(0, 0, 0, 0);

  const days = Math.max(0, Math.round((end - start) / 86400000));
  const sla = Number(record.sla_days || 14);
  const isOverdue = !isFinal && days > sla;

  return {
    days,
    isFinal,
    isOverdue,
    label: isFinal ? `${days}d Final` : `${days}d Open`,
  };
}

export async function uploadSubmittalFiles(docId, revision, fileList) {
  const uploaded = [];
  for (const file of fileList) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${docId}/rev-${revision}/${Date.now()}-${safeName}`;
    const { error } = await supabase.storage
      .from('submittal-files')
      .upload(path, file, { upsert: false });
    if (error) throw error;

    uploaded.push({
      name: file.name,
      path,
      size: file.size,
      type: file.type,
      uploaded_at: new Date().toISOString(),
    });
  }
  return uploaded;
}

export async function openSubmittalFile(path) {
  if (!path || !supabase?.storage) return;
  const { data, error } = await supabase.storage
    .from('submittal-files')
    .createSignedUrl(path, 300);
  if (error || !data?.signedUrl) {
    throw error || new Error('Could not create signed URL.');
  }
  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
}