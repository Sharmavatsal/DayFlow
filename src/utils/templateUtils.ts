import type { Template, DayAssignments, DailyLog, DailyLogs } from '../types';
import { getWeekday } from './dateUtils';

export const getActiveTemplate = (
  dayAssignments: DayAssignments,
  templates: Template[],
  date: Date
): Template | null => {
  const weekday = getWeekday(date);
  const templateId = dayAssignments[weekday];
  if (!templateId) return null;
  return templates.find(t => t.id === templateId) ?? null;
};

export const getCompletionRate = (
  log: DailyLog | undefined,
  template: Template | null
): { completed: number; total: number; rate: number } => {
  const templateTotal = template?.blocks.length ?? 0;
  const oneOffTotal = log?.oneOffTasks.length ?? 0;
  const total = templateTotal + oneOffTotal;

  if (total === 0) return { completed: 0, total: 0, rate: 0 };

  const completedBlocks = Object.values(log?.completedBlocks ?? {}).filter(Boolean).length;
  const completedOneOff = (log?.oneOffTasks ?? []).filter(t => t.completed).length;
  const completed = completedBlocks + completedOneOff;

  return { completed, total, rate: completed / total };
};

export const getWeekCompletionData = (
  dailyLogs: DailyLogs,
  templates: Template[],
  dayAssignments: DayAssignments
): { date: string; rate: number; label: string }[] => {
  const days: { date: string; rate: number; label: string }[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const log = dailyLogs[key];
    const template = getActiveTemplate(dayAssignments, templates, d);
    const { rate } = getCompletionRate(log, template);

    days.push({
      date: key,
      rate: Math.round(rate * 100),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
    });
  }
  return days;
};

export const getStreak = (
  dailyLogs: DailyLogs,
  templates: Template[],
  dayAssignments: DayAssignments,
  threshold = 0.7
): { current: number; best: number } => {
  let current = 0;
  let best = 0;
  let temp = 0;
  const today = new Date();

  // Check up to 365 days back
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const log = dailyLogs[key];
    const template = getActiveTemplate(dayAssignments, templates, d);
    const { rate, total } = getCompletionRate(log, template);

    if (total > 0 && rate >= threshold) {
      temp++;
      if (i === 0 || (i <= current + 1)) current = temp;
      if (temp > best) best = temp;
    } else {
      if (i === 0) { current = 0; }
      if (temp > best) best = temp;
      if (i > 0) temp = 0;
    }
  }
  return { current, best };
};
