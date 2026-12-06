import type { AttendanceChoice } from './validation';

export interface RsvpSubmissionRecord {
  id: string;
  name: string;
  phone: string;
  attendance: Exclude<AttendanceChoice, ''>;
  attendanceLabel: string;
  message: string;
  whatsappUrl: string;
  submittedAt: string;
}

const STORAGE_KEY = 'ramshev_rsvps_v1';

export function getStoredRsvps(): RsvpSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function buildRsvpWhatsAppUrl(params: {
  hostWhatsappDigits: string;
  name: string;
  phone: string;
  attendanceLabel: string;
  message: string;
}): string {
  const lines = [
    '*रामशेव — Housewarming Ceremony RSVP*',
    'From Gaikwad Family',
    '',
    `*Guest Name:* ${params.name.trim()}`,
    `*Guest Phone / WhatsApp:* ${params.phone.trim()}`,
    `*Response:* ${params.attendanceLabel}`,
  ];

  if (params.message.trim()) {
    lines.push(`*Message / Query:* ${params.message.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  const targetDigits = params.hostWhatsappDigits.replace(/\D/g, '');
  return `https://wa.me/${targetDigits}?text=${encoded}`;
}

export async function submitRsvp(payload: {
  hostWhatsappDigits: string;
  name: string;
  phone: string;
  attendance: Exclude<AttendanceChoice, ''>;
  attendanceLabel: string;
  message: string;
}): Promise<RsvpSubmissionRecord> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const whatsappUrl = buildRsvpWhatsAppUrl({
    hostWhatsappDigits: payload.hostWhatsappDigits,
    name: payload.name,
    phone: payload.phone,
    attendanceLabel: payload.attendanceLabel,
    message: payload.message,
  });

  const record: RsvpSubmissionRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    attendance: payload.attendance,
    attendanceLabel: payload.attendanceLabel,
    message: payload.message.trim(),
    whatsappUrl,
    submittedAt: new Date().toISOString(),
  };

  try {
    const existing = getStoredRsvps();
    const updated = [record, ...existing].slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }

  return record;
}
