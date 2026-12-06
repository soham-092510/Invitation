export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isExpired: boolean;
}

/**
 * Computes the UTC epoch milliseconds for a wall-clock date & time in a specific IANA timezone.
 * Works reliably across any visitor browser timezone without external date libraries.
 */
export function getTargetTimestampInTimezone(
  dateStr: string,
  timeStr: string,
  timeZone: string
): number {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = timeStr.split(':').map(Number);

  // Start with a UTC guess using the same numeric components
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, 0, 0);

  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(new Date(utcGuess));
    const lookup: Record<string, number> = {};
    for (const part of parts) {
      if (part.type !== 'literal') {
        lookup[part.type] = Number(part.value);
      }
    }

    const tzHour = lookup.hour === 24 ? 0 : lookup.hour;
    const interpretedAsUtc = Date.UTC(
      lookup.year,
      lookup.month - 1,
      lookup.day,
      tzHour,
      lookup.minute,
      lookup.second,
      0
    );

    const offsetMs = interpretedAsUtc - utcGuess;
    return utcGuess - offsetMs;
  } catch {
    // Fallback to Asia/Kolkata (+05:30) if Intl timezone is unsupported
    return utcGuess - 5.5 * 60 * 60 * 1000;
  }
}

export function calculateTimeRemaining(
  targetMs: number,
  nowMs: number = Date.now()
): CountdownResult {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isExpired: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isExpired: false,
  };
}

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}
