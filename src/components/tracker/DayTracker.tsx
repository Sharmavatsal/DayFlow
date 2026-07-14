import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTodayKey, keyToDate, formatDisplayDate, isBlockPast, dateToKey } from '../../utils/dateUtils';
import { getActiveTemplate, getCompletionRate } from '../../utils/templateUtils';
import TimeBlockRow from './TimeBlockRow';
import ProgressRing from './ProgressRing';
import { OneOffTaskRow } from './OneOffTaskRow';
import DailyNotes from '../notes/DailyNotes';
import MiniCalendar from '../calendar/MiniCalendar';

const DayTracker: React.FC = () => {
  const {
    currentDate, setCurrentDate,
    templates, dayAssignments,
    getLogForDate,
    toggleBlock, addOneOffTask, toggleOneOffTask, deleteOneOffTask
  } = useApp();

  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);

  const dateObj = keyToDate(currentDate);
  const isToday = currentDate === getTodayKey();
  const activeTemplate = getActiveTemplate(dayAssignments, templates, dateObj);
  const log = getLogForDate(currentDate);
  const { completed, total, rate } = getCompletionRate(log, activeTemplate);

  const handlePrevDay = () => {
    const prev = new Date(dateObj);
    prev.setDate(prev.getDate() - 1);
    setCurrentDate(dateToKey(prev));
  };

  const handleNextDay = () => {
    const next = new Date(dateObj);
    next.setDate(next.getDate() + 1);
    setCurrentDate(dateToKey(next));
  };

  const handleAddOneOff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;
    addOneOffTask(currentDate, newTaskLabel.trim());
    setNewTaskLabel('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-20">
      {/* Header & Date Nav */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 bg-[var(--color-bg-secondary)] p-2 rounded-xl border border-[var(--color-border)] w-fit relative">
          <button onClick={handlePrevDay} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded-lg transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex items-center gap-2 min-w-[200px] justify-center font-medium hover:bg-[var(--color-bg-tertiary)] py-2 rounded-lg transition-colors"
          >
            <CalendarIcon size={18} className="text-[var(--color-accent)]" />
            {formatDisplayDate(dateObj)}
          </button>
          <button onClick={handleNextDay} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded-lg transition-colors">
            <ChevronRight size={20} />
          </button>

          {showCalendar && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowCalendar(false)} />
              <MiniCalendar 
                currentDate={dateObj} 
                onSelectDate={setCurrentDate} 
                onClose={() => setShowCalendar(false)} 
              />
            </>
          )}
        </div>

        {!isToday && (
          <button
            onClick={() => setCurrentDate(getTodayKey())}
            className="px-4 py-2 bg-[var(--color-accent-muted)] text-[var(--color-accent)] font-medium rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors w-fit"
          >
            Back to Today
          </button>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Tracker */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">Schedule Tracker</h2>
              <p className="text-[var(--color-text-secondary)] text-sm">
                {activeTemplate ? `Using "${activeTemplate.name}"` : 'No template assigned for this day.'}
              </p>
            </div>
            {total > 0 && (
              <div className="flex items-center gap-3 bg-[var(--color-bg-secondary)] p-3 rounded-xl border border-[var(--color-border)]">
                <div className="text-right">
                  <div className="font-bold">{completed} / {total}</div>
                  <div className="text-xs text-[var(--color-text-secondary)]">Completed</div>
                </div>
                <ProgressRing progress={rate} size={48} strokeWidth={4} />
              </div>
            )}
          </div>

          <div className="space-y-3">
            {activeTemplate?.blocks.map(block => (
              <TimeBlockRow
                key={block.id}
                block={block}
                completed={!!log.completedBlocks[block.id]}
                isPast={isBlockPast(block.endTime, dateObj)}
                onToggle={() => toggleBlock(currentDate, block.id)}
              />
            ))}
            
            {/* One-off tasks */}
            {log.oneOffTasks.map(task => (
              <OneOffTaskRow
                key={task.id}
                task={task}
                onToggle={(id) => toggleOneOffTask(currentDate, id)}
                onDelete={(id) => deleteOneOffTask(currentDate, id)}
              />
            ))}

            {(!activeTemplate || activeTemplate.blocks.length === 0) && log.oneOffTasks.length === 0 && (
              <div className="p-8 text-center rounded-xl border border-dashed border-[var(--color-border)] text-[var(--color-text-secondary)]">
                Nothing scheduled for today.
              </div>
            )}
          </div>

          {/* Add one-off task */}
          <form onSubmit={handleAddOneOff} className="flex gap-2">
            <input
              type="text"
              value={newTaskLabel}
              onChange={e => setNewTaskLabel(e.target.value)}
              placeholder="Add a one-off task for today..."
              className="flex-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--color-accent)] text-sm"
            />
            <button
              type="submit"
              disabled={!newTaskLabel.trim()}
              className="px-4 py-2 bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)] rounded-lg transition-colors disabled:opacity-50"
            >
              <Plus size={20} />
            </button>
          </form>
        </div>

        {/* Right Col: Notes */}
        <div className="h-full">
          <DailyNotes date={currentDate} initialNotes={log.notes} />
        </div>

      </div>
    </div>
  );
};

export default DayTracker;
