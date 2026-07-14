// ─── Template & Scheduler ─────────────────────────────────────────────────────

export type Category = 'Work' | 'Health' | 'Personal' | 'Study' | 'Other';

export const CATEGORY_COLORS: Record<Category, string> = {
  Work: '#3b82f6',
  Health: '#10b981',
  Personal: '#8b5cf6',
  Study: '#f59e0b',
  Other: '#6b7280',
};

export interface TimeBlock {
  id: string;
  startTime: string; // "06:00"
  endTime: string;   // "07:00"
  label: string;
  category: Category;
}

export interface Template {
  id: string;
  name: string;
  blocks: TimeBlock[];
}

// 0=Sun, 1=Mon, ..., 6=Sat
export type DayAssignments = Record<number, string>; // weekday → templateId

// ─── Daily Logs ───────────────────────────────────────────────────────────────

export interface OneOffTask {
  id: string;
  label: string;
  completed: boolean;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  completedBlocks: Record<string, boolean>;
  oneOffTasks: OneOffTask[];
  notes: string;
}

// keyed by date string
export type DailyLogs = Record<string, DailyLog>;

// ─── Standalone To-Dos ────────────────────────────────────────────────────────

export type Priority = 'Low' | 'Medium' | 'High';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string; // YYYY-MM-DD
  createdAt: string;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export type View = 'today' | 'scheduler' | 'todos' | 'stats';
