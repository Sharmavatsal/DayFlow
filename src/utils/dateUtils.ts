import { format, parseISO, isToday, isBefore, startOfDay } from 'date-fns';

export const getTodayKey = (): string => format(new Date(), 'yyyy-MM-dd');

export const dateToKey = (date: Date): string => format(date, 'yyyy-MM-dd');

export const keyToDate = (key: string): Date => parseISO(key);

export const formatDisplayDate = (date: Date): string =>
  format(date, 'EEEE, MMMM d, yyyy');

export const formatShortDate = (date: Date): string =>
  format(date, 'MMM d');

export const formatTimeRange = (start: string, end: string): string => {
  const toAmPm = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const period = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${period}`;
  };
  return `${toAmPm(start)} – ${toAmPm(end)}`;
};

export const getWeekday = (date: Date): number => date.getDay();

export const isTodayDate = (date: Date): boolean => isToday(date);

/** Returns true if the block's end time has already passed for today */
export const isBlockPast = (endTime: string, date: Date): boolean => {
  if (!isToday(date)) return isBefore(date, startOfDay(new Date()));
  const now = new Date();
  const [h, m] = endTime.split(':').map(Number);
  const blockEnd = new Date(date);
  blockEnd.setHours(h, m, 0, 0);
  return isBefore(blockEnd, now);
};
