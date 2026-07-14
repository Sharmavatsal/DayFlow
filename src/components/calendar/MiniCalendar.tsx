import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getCompletionRate, getActiveTemplate } from '../../utils/templateUtils';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';

interface MiniCalendarProps {
  currentDate: Date;
  onSelectDate: (dateStr: string) => void;
  onClose: () => void;
}

const MiniCalendar: React.FC<MiniCalendarProps> = ({ currentDate, onSelectDate, onClose }) => {
  const { dailyLogs, templates, dayAssignments } = useApp();
  const [viewDate, setViewDate] = useState(currentDate);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(subMonths(viewDate, 1));
  };
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(addMonths(viewDate, 1));
  };

  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(monthStart);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Add padding for start of month
  const startDay = monthStart.getDay();
  const blanks = Array(startDay).fill(null);

  const getDayColor = (date: Date) => {
    const key = format(date, 'yyyy-MM-dd');
    const log = dailyLogs[key];
    if (!log && date > new Date()) return 'bg-transparent text-[var(--color-text-secondary)]';
    
    const template = getActiveTemplate(dayAssignments, templates, date);
    if (!template && !log) return 'bg-transparent text-[var(--color-text-secondary)]';
    
    const { rate, total } = getCompletionRate(log, template);
    
    if (total === 0) return 'bg-transparent text-[var(--color-text-secondary)]';
    if (rate >= 0.8) return 'bg-[var(--color-success)]/20 text-[var(--color-success)]';
    if (rate >= 0.5) return 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]';
    return 'bg-[var(--color-danger)]/20 text-[var(--color-danger)]';
  };

  return (
    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 p-4 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl shadow-2xl w-72">
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePrev} className="p-1 hover:bg-[var(--color-bg-tertiary)] rounded"><ChevronLeft size={18} /></button>
        <span className="font-semibold text-sm">{format(viewDate, 'MMMM yyyy')}</span>
        <button onClick={handleNext} className="p-1 hover:bg-[var(--color-bg-tertiary)] rounded"><ChevronRight size={18} /></button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} className="text-xs text-[var(--color-text-muted)] font-medium py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {blanks.map((_, i) => (
          <div key={`blank-${i}`} className="h-8" />
        ))}
        {days.map((d, i) => {
          const isSelected = isSameDay(d, currentDate);
          const isCurrentMonth = isSameMonth(d, viewDate);
          
          return (
            <button
              key={i}
              onClick={() => {
                onSelectDate(format(d, 'yyyy-MM-dd'));
                onClose();
              }}
              className={`
                h-8 w-8 rounded-full text-xs flex items-center justify-center transition-all mx-auto
                ${isSelected ? 'ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-bg-secondary)]' : 'hover:ring-1 hover:ring-[var(--color-border)]'}
                ${isCurrentMonth ? getDayColor(d) : 'opacity-30'}
              `}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MiniCalendar;
