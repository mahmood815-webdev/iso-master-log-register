import { supabase } from './supabaseClient';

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

  const isFinal =
    FINAL_STATUSES.includes(record.status) || Boolean(record.final_date);
  const end = record.final_date
    ? new Date(`${record.final_date}T00:00:00`)
    : new Date();
  end.setHours(0, 0, 0, 0);

  const days = Math.max(0, Math.round((end - start) / 86400000));
  const sla = Number(record.sla_days || 14);
  const isOverdue = !isFinal && days > sla;

  return {
    days,
    isFinal,
    isOverdue,
    label: isFinal
      ? `${days} day${days === 1 ? '' : 's'} (Final)`
      : `${days} day${days === 1 ? '' : 's'} open`,
  };
}

export async function openSubmittalFile(path) {
  if (!path || !supabase?.storage) return;
  const { data, error } = await supabase.storage
    .from('submittal-files')
    .createSignedUrl(path, 300);

  if (error || !data?.signedUrl) {
    throw error || new Error('Could not create signed file URL.');
  }
  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
}
