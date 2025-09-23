import dayjs, { Dayjs } from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import isBetweenPlugin from 'dayjs/plugin/isBetween';
import durationPlugin from 'dayjs/plugin/duration';

// Extend dayjs with plugins
dayjs.extend(relativeTime);
dayjs.extend(timezone);
dayjs.extend(utc);
dayjs.extend(customParseFormat);
dayjs.extend(advancedFormat);
dayjs.extend(isBetweenPlugin);
dayjs.extend(durationPlugin);

export const DEFAULT_DATE_FORMAT = 'YYYY-MM-DD';
export const DEFAULT_DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
export const DISPLAY_DATE_FORMAT = 'MMM DD, YYYY';
export const DISPLAY_DATETIME_FORMAT = 'MMM DD, YYYY HH:mm';
export const TIME_FORMAT = 'HH:mm';

/**
 * Format date with custom format
 */
export function formatDate(
  date: string | Date | Dayjs,
  format: string = DISPLAY_DATE_FORMAT
): string {
  return dayjs(date).format(format);
}

/**
 * Format date for display
 */
export function formatDisplayDate(date: string | Date | Dayjs): string {
  return dayjs(date).format(DISPLAY_DATE_FORMAT);
}

/**
 * Format datetime for display
 */
export function formatDisplayDateTime(date: string | Date | Dayjs): string {
  return dayjs(date).format(DISPLAY_DATETIME_FORMAT);
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export function getRelativeTime(date: string | Date | Dayjs): string {
  return dayjs(date).fromNow();
}

/**
 * Get time from date
 */
export function getTime(date: string | Date | Dayjs): string {
  return dayjs(date).format(TIME_FORMAT);
}

/**
 * Check if date is today
 */
export function isToday(date: string | Date | Dayjs): boolean {
  return dayjs(date).isSame(dayjs(), 'day');
}

/**
 * Check if date is yesterday
 */
export function isYesterday(date: string | Date | Dayjs): boolean {
  return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day');
}

/**
 * Check if date is this week
 */
export function isThisWeek(date: string | Date | Dayjs): boolean {
  return dayjs(date).isSame(dayjs(), 'week');
}

/**
 * Check if date is this month
 */
export function isThisMonth(date: string | Date | Dayjs): boolean {
  return dayjs(date).isSame(dayjs(), 'month');
}

/**
 * Check if date is this year
 */
export function isThisYear(date: string | Date | Dayjs): boolean {
  return dayjs(date).isSame(dayjs(), 'year');
}

/**
 * Get start of day
 */
export function startOfDay(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).startOf('day');
}

/**
 * Get end of day
 */
export function endOfDay(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).endOf('day');
}

/**
 * Get start of week
 */
export function startOfWeek(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).startOf('week');
}

/**
 * Get end of week
 */
export function endOfWeek(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).endOf('week');
}

/**
 * Get start of month
 */
export function startOfMonth(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).startOf('month');
}

/**
 * Get end of month
 */
export function endOfMonth(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).endOf('month');
}

/**
 * Get start of year
 */
export function startOfYear(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).startOf('year');
}

/**
 * Get end of year
 */
export function endOfYear(date: string | Date | Dayjs): Dayjs {
  return dayjs(date).endOf('year');
}

/**
 * Add time to date
 */
export function addTime(
  date: string | Date | Dayjs,
  amount: number,
  unit: dayjs.ManipulateType
): Dayjs {
  return dayjs(date).add(amount, unit);
}

/**
 * Subtract time from date
 */
export function subtractTime(
  date: string | Date | Dayjs,
  amount: number,
  unit: dayjs.ManipulateType
): Dayjs {
  return dayjs(date).subtract(amount, unit);
}

/**
 * Get difference between two dates
 */
export function getDifference(
  date1: string | Date | Dayjs,
  date2: string | Date | Dayjs,
  unit: dayjs.QUnitType = 'day'
): number {
  return dayjs(date1).diff(dayjs(date2), unit);
}

/**
 * Check if date is between two dates
 */
export function isBetween(
  date: string | Date | Dayjs,
  start: string | Date | Dayjs,
  end: string | Date | Dayjs,
  unit: dayjs.OpUnitType = 'day'
): boolean {
  return dayjs(date).isBetween(dayjs(start), dayjs(end), unit, '[]');
}

/**
 * Get age from birth date
 */
export function getAge(birthDate: string | Date | Dayjs): number {
  return dayjs().diff(dayjs(birthDate), 'year');
}

/**
 * Format duration in human readable format
 */
export function formatDuration(milliseconds: number): string {
  const duration = dayjs.duration(milliseconds);
  
  if (duration.asYears() >= 1) {
    const years = Math.floor(duration.asYears());
    const months = duration.months();
    return months > 0 ? `${years}y ${months}m` : `${years}y`;
  }
  
  if (duration.asMonths() >= 1) {
    const months = Math.floor(duration.asMonths());
    const days = duration.days();
    return days > 0 ? `${months}m ${days}d` : `${months}m`;
  }
  
  if (duration.asDays() >= 1) {
    const days = Math.floor(duration.asDays());
    const hours = duration.hours();
    return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  }
  
  if (duration.asHours() >= 1) {
    const hours = Math.floor(duration.asHours());
    const minutes = duration.minutes();
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  
  if (duration.asMinutes() >= 1) {
    const minutes = Math.floor(duration.asMinutes());
    const seconds = duration.seconds();
    return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`;
  }
  
  return `${Math.floor(duration.asSeconds())}s`;
}

/**
 * Get business days between two dates
 */
export function getBusinessDays(
  startDate: string | Date | Dayjs,
  endDate: string | Date | Dayjs
): number {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  let businessDays = 0;
  let current = start;
  
  while (current.isBefore(end) || current.isSame(end, 'day')) {
    const dayOfWeek = current.day();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      businessDays++;
    }
    current = current.add(1, 'day');
  }
  
  return businessDays;
}

/**
 * Get timezone list for selection
 */
export function getTimezoneList(): Array<{ label: string; value: string }> {
  return [
    { label: 'UTC', value: 'UTC' },
    { label: 'Pacific Time (PT)', value: 'America/Los_Angeles' },
    { label: 'Mountain Time (MT)', value: 'America/Denver' },
    { label: 'Central Time (CT)', value: 'America/Chicago' },
    { label: 'Eastern Time (ET)', value: 'America/New_York' },
    { label: 'London (GMT)', value: 'Europe/London' },
    { label: 'Paris (CET)', value: 'Europe/Paris' },
    { label: 'Tokyo (JST)', value: 'Asia/Tokyo' },
    { label: 'Sydney (AEST)', value: 'Australia/Sydney' },
  ];
}

/**
 * Convert date to timezone
 */
export function convertToTimezone(
  date: string | Date | Dayjs,
  timezone: string
): Dayjs {
  return dayjs(date).tz(timezone);
}

export { dayjs };