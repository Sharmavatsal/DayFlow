import React, { useState, useEffect, useRef } from 'react';
import { BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface DailyNotesProps {
  date: string;
  initialNotes: string;
}

const DailyNotes: React.FC<DailyNotesProps> = ({ date, initialNotes }) => {
  const { updateNotes } = useApp();
  const [text, setText] = useState(initialNotes);
  const [isSaving, setIsSaving] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset local state if date changes (but keep in sync with context initially)
  useEffect(() => {
    setText(initialNotes);
  }, [date, initialNotes]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setIsSaving(true);

    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    
    saveTimeoutRef.current = setTimeout(() => {
      updateNotes(date, val);
      setIsSaving(false);
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)] overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]/50">
        <h3 className="font-semibold flex items-center gap-2">
          <BookOpen size={18} className="text-[var(--color-accent)]" />
          Daily Notes
        </h3>
        <span className="text-xs text-[var(--color-text-muted)]">
          {isSaving ? 'Saving...' : 'Saved'}
        </span>
      </div>
      
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Jot down thoughts, reminders, or reflections for today..."
        className="flex-1 w-full bg-transparent p-4 resize-none focus:outline-none text-[var(--color-text-primary)] leading-relaxed"
        style={{ minHeight: '300px' }}
      />
      
      <div className="p-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)] text-right">
        {text.length} chars
      </div>
    </div>
  );
};

export default DailyNotes;
