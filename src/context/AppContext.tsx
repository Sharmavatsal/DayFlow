import React, { createContext, useContext, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import type {
  Template, DayAssignments, DailyLog, DailyLogs, Todo, View, OneOffTask
} from '../types';
import { getTodayKey } from '../utils/dateUtils';

interface AppContextType {
  // Templates
  templates: Template[];
  setTemplates: (v: Template[] | ((p: Template[]) => Template[])) => void;
  dayAssignments: DayAssignments;
  setDayAssignments: (v: DayAssignments | ((p: DayAssignments) => DayAssignments)) => void;

  // Daily logs
  dailyLogs: DailyLogs;
  getLogForDate: (date: string) => DailyLog;
  updateNotes: (date: string, notes: string) => void;
  toggleBlock: (date: string, blockId: string) => void;
  addOneOffTask: (date: string, label: string) => void;
  toggleOneOffTask: (date: string, taskId: string) => void;
  deleteOneOffTask: (date: string, taskId: string) => void;

  // Todos
  todos: Todo[];
  setTodos: (v: Todo[] | ((p: Todo[]) => Todo[])) => void;

  // Navigation
  currentDate: string;
  setCurrentDate: (d: string) => void;
  currentView: View;
  setCurrentView: (v: View) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [templates, setTemplates] = useLocalStorage<Template[]>('dayflow_templates', []);
  const [dayAssignments, setDayAssignments] = useLocalStorage<DayAssignments>('dayflow_assignments', {});
  const [dailyLogs, setDailyLogs] = useLocalStorage<DailyLogs>('dayflow_logs', {});
  const [todos, setTodos] = useLocalStorage<Todo[]>('dayflow_todos', []);
  const [currentDate, setCurrentDate] = useLocalStorage<string>('dayflow_currentDate', getTodayKey());
  const [currentView, setCurrentView] = useLocalStorage<View>('dayflow_view', 'today');

  const getLogForDate = useCallback((date: string): DailyLog => {
    return dailyLogs[date] ?? {
      date,
      completedBlocks: {},
      oneOffTasks: [],
      notes: '',
    };
  }, [dailyLogs]);

  const updateLog = useCallback((date: string, updater: (log: DailyLog) => DailyLog) => {
    setDailyLogs(prev => {
      const existing = prev[date] ?? { date, completedBlocks: {}, oneOffTasks: [], notes: '' };
      return { ...prev, [date]: updater(existing) };
    });
  }, [setDailyLogs]);

  const updateNotes = useCallback((date: string, notes: string) => {
    updateLog(date, log => ({ ...log, notes }));
  }, [updateLog]);

  const toggleBlock = useCallback((date: string, blockId: string) => {
    updateLog(date, log => ({
      ...log,
      completedBlocks: {
        ...log.completedBlocks,
        [blockId]: !log.completedBlocks[blockId],
      },
    }));
  }, [updateLog]);

  const addOneOffTask = useCallback((date: string, label: string) => {
    const task: OneOffTask = {
      id: `oot_${Date.now()}`,
      label,
      completed: false,
    };
    updateLog(date, log => ({ ...log, oneOffTasks: [...log.oneOffTasks, task] }));
  }, [updateLog]);

  const toggleOneOffTask = useCallback((date: string, taskId: string) => {
    updateLog(date, log => ({
      ...log,
      oneOffTasks: log.oneOffTasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  }, [updateLog]);

  const deleteOneOffTask = useCallback((date: string, taskId: string) => {
    updateLog(date, log => ({
      ...log,
      oneOffTasks: log.oneOffTasks.filter(t => t.id !== taskId),
    }));
  }, [updateLog]);

  return (
    <AppContext.Provider value={{
      templates, setTemplates,
      dayAssignments, setDayAssignments,
      dailyLogs, getLogForDate,
      updateNotes, toggleBlock,
      addOneOffTask, toggleOneOffTask, deleteOneOffTask,
      todos, setTodos,
      currentDate, setCurrentDate,
      currentView, setCurrentView,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
