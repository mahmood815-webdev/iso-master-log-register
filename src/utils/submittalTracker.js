import { supabase } from '../supabaseClient';

const FINAL_STATUSES = [
  'Approved (Code A)',
  'Approved as Noted (Code B)',
  'Revise & Resubmit (Code C)',
  'Rejected (Code D)',
];

/**
 * Calculates days from submitted_date to final_date (or today if still open).
 */
export function getTurnaroundInfo(record) {
  if (!record?.submitted_date) {
    return { days: null, label: '—', isFinal: false, isOverdue: false };
  }

  const start = new Date(record.submitted_date);
  const isFinal = FINAL_STATUSES.includes(record.status) || Boolean(record.final_date);
  const end = record.final_date ? new Date(record.final_date) : new Date();

  const diffMs = end.setHours(0, 0, 0, 0) - start.setHours(0, 0, 0, 0);
  const days = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
  const sla = Number(record.sla_days || 14);
  const isOverdue = !isFinal && days > sla;

  return {
    days,
    isFinal,
    isOverdue,
    label: isFinal ? `${days} day${days === 1 ? '' : 's'} (Final)` : `${days} day${days === 1 ? '' : 's'} open`,
  };
}

/**
 * Uploads selected File objects to Supabase Storage and returns attachment metadata.
 */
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

/**
 * Opens a private file using a short-lived signed URL.
 */
export async function openSubmittalFile(path) {
  const { data, error } = await supabase.storage
    .from('submittal-files')
    .createSignedUrl(path, 300); // valid for 5 minutes

  if (error) throw error;
  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
}