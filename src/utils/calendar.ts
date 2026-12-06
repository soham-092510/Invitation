import { getTargetTimestampInTimezone } from './countdown';

function formatIcsDateUtc(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

export function downloadCalendarInvite(params: {
  title: string;
  description: string;
  location: string;
  eventDate: string;
  eventTime: string;
  timezone: string;
}): void {
  const startMs = getTargetTimestampInTimezone(
    params.eventDate,
    params.eventTime,
    params.timezone
  );
  const endMs = startMs + 3 * 60 * 60 * 1000;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RamShev//Housewarming Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@ramshev-gaikwad`,
    `DTSTAMP:${formatIcsDateUtc(Date.now())}`,
    `DTSTART:${formatIcsDateUtc(startMs)}`,
    `DTEND:${formatIcsDateUtc(endMs)}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${params.location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'housewarming-save-the-date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
