import React from 'react';
import { Trash2, Calendar, AlertCircle } from 'lucide-react';
import type { Todo } from '../../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_COLORS = {
  High: 'var(--color-danger)',
  Medium: 'var(--color-warning)',
  Low: 'var(--color-text-secondary)',
};

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl border transition-all group ${
      todo.completed ? 'bg-[var(--color-bg-primary)] opacity-60 border-[var(--color-border-subtle)]' : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent-muted)]'
    }`}>
      <input
        type="checkbox"
        className="custom-checkbox mt-1"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      
      <div className="flex-1 space-y-1.5">
        <div className={`font-medium ${todo.completed ? 'text-[var(--color-text-muted)] line-through' : ''}`}>
          {todo.text}
        </div>
        
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="flex items-center gap-1 font-medium" style={{ color: PRIORITY_COLORS[todo.priority] }}>
            <AlertCircle size={12} /> {todo.priority}
          </span>
          
          {todo.dueDate && (
            <span className="flex items-center gap-1 text-[var(--color-text-secondary)]">
              <Calendar size={12} /> {todo.dueDate}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 opacity-0 group-hover:opacity-100 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-bg-tertiary)] transition-all rounded-lg"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};
