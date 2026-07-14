import React from 'react';
import { Trash2 } from 'lucide-react';
import type { OneOffTask } from '../../types';

interface OneOffTaskRowProps {
  task: OneOffTask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const OneOffTaskRow: React.FC<OneOffTaskRowProps> = ({ task, onToggle, onDelete }) => {
  return (
    <div className="flex items-center gap-4 py-3 group border-b border-[var(--color-border-subtle)] last:border-0">
      <input
        type="checkbox"
        className="custom-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span
        className={`flex-1 transition-all ${
          task.completed ? 'text-[var(--color-text-muted)] line-through' : ''
        }`}
      >
        {task.label}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-all rounded"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};
