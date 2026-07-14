import React from 'react';
import { CATEGORY_COLORS } from '../../types';
import type { TimeBlock } from '../../types';

interface TimeBlockRowProps {
  block: TimeBlock;
  completed: boolean;
  isPast: boolean;
  onToggle: () => void;
}

const TimeBlockRow: React.FC<TimeBlockRowProps> = ({ block, completed, isPast, onToggle }) => {
  const isMissed = isPast && !completed;

  return (
    <div
      className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all ${
        completed ? 'bg-[var(--color-bg-primary)] opacity-60 border-[var(--color-border-subtle)]' : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent-muted)]'
      }`}
    >
      {/* Missed Indicator */}
      {isMissed && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-[var(--color-warning)] rounded-r-md opacity-75" />
      )}

      <input
        type="checkbox"
        className="custom-checkbox"
        checked={completed}
        onChange={onToggle}
      />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
        <div className={`font-mono text-sm ${completed ? 'text-[var(--color-text-muted)] line-through' : 'text-[var(--color-text-secondary)]'}`}>
          {block.startTime} - {block.endTime}
        </div>
        
        <div className={`col-span-2 font-medium ${completed ? 'text-[var(--color-text-muted)] line-through' : ''}`}>
          {block.label}
        </div>

        <div className="flex items-center gap-2 md:justify-end">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: completed ? 'var(--color-text-muted)' : CATEGORY_COLORS[block.category] }}
          />
          <span className={`text-xs ${completed ? 'text-[var(--color-text-muted)]' : 'text-[var(--color-text-secondary)]'}`}>
            {block.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TimeBlockRow;
