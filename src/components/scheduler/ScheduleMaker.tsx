import React, { useState } from 'react';
import { Plus, Trash2, GripVertical, Check } from 'lucide-react';
import type { TimeBlock, Template, Category } from '../../types';
import { CATEGORY_COLORS } from '../../types';
import { useApp } from '../../context/AppContext';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ScheduleMaker: React.FC = () => {
  const { templates, setTemplates, dayAssignments, setDayAssignments } = useApp();
  const [activeTab, setActiveTab] = useState<string>(templates[0]?.id || 'new');

  const createNewTemplate = () => {
    const newTemplate: Template = {
      id: `tpl_${Date.now()}`,
      name: `Template ${templates.length + 1}`,
      blocks: [],
    };
    setTemplates([...templates, newTemplate]);
    setActiveTab(newTemplate.id);
  };

  const currentTemplate = templates.find(t => t.id === activeTab);

  const updateTemplate = (updates: Partial<Template>) => {
    setTemplates(templates.map(t => t.id === activeTab ? { ...t, ...updates } : t));
  };

  const addBlock = (block: TimeBlock) => {
    if (!currentTemplate) return;
    const newBlocks = [...currentTemplate.blocks, block].sort((a, b) => 
      a.startTime.localeCompare(b.startTime)
    );
    updateTemplate({ blocks: newBlocks });
  };

  const deleteBlock = (blockId: string) => {
    if (!currentTemplate) return;
    updateTemplate({ blocks: currentTemplate.blocks.filter(b => b.id !== blockId) });
  };

  const deleteTemplate = () => {
    if (!currentTemplate || !window.confirm('Delete this template?')) return;
    const nextTemplates = templates.filter(t => t.id !== currentTemplate.id);
    setTemplates(nextTemplates);
    setActiveTab(nextTemplates[0]?.id || 'new');
    
    // Clear assignments
    const nextAssignments = { ...dayAssignments };
    Object.keys(nextAssignments).forEach(day => {
      if (nextAssignments[Number(day)] === currentTemplate.id) {
        delete nextAssignments[Number(day)];
      }
    });
    setDayAssignments(nextAssignments);
  };

  const toggleDayAssignment = (dayIdx: number) => {
    if (!currentTemplate) return;
    const next = { ...dayAssignments };
    if (next[dayIdx] === currentTemplate.id) {
      delete next[dayIdx];
    } else {
      next[dayIdx] = currentTemplate.id;
    }
    setDayAssignments(next);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Schedule Maker</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Design your ideal daily routines and assign them to days of the week.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2" style={{ borderBottom: '1px solid var(--color-border)' }}>
        {templates.map(tpl => (
          <button
            key={tpl.id}
            onClick={() => setActiveTab(tpl.id)}
            className={`px-4 py-2 rounded-t-lg font-medium transition-colors whitespace-nowrap`}
            style={{
              backgroundColor: activeTab === tpl.id ? 'var(--color-bg-secondary)' : 'transparent',
              color: activeTab === tpl.id ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              border: activeTab === tpl.id ? '1px solid var(--color-border)' : '1px solid transparent',
              borderBottom: 'none'
            }}
          >
            {tpl.name}
          </button>
        ))}
        <button
          onClick={createNewTemplate}
          className="px-4 py-2 rounded-t-lg font-medium flex items-center gap-2 hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] whitespace-nowrap"
        >
          <Plus size={16} /> New Template
        </button>
      </div>

      {currentTemplate ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-4">
              <input
                type="text"
                value={currentTemplate.name}
                onChange={e => updateTemplate({ name: e.target.value })}
                className="text-xl font-semibold bg-transparent border-none outline-none focus:ring-0 p-0"
                style={{ color: 'var(--color-text-primary)' }}
              />
              <button onClick={deleteTemplate} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors rounded-lg">
                <Trash2 size={18} />
              </button>
            </div>

            {/* Blocks List */}
            <div className="space-y-3">
              {currentTemplate.blocks.length === 0 ? (
                <div className="p-8 text-center rounded-xl border-2 border-dashed border-[var(--color-border)] text-[var(--color-text-secondary)]">
                  No time blocks yet. Add one below!
                </div>
              ) : (
                currentTemplate.blocks.map(block => (
                  <div key={block.id} className="flex items-center gap-3 p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] group">
                    <GripVertical size={18} className="text-[var(--color-text-muted)] cursor-grab" />
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: CATEGORY_COLORS[block.category] }}
                    />
                    <div className="flex-1 grid grid-cols-3 items-center gap-4">
                      <div className="font-mono text-sm text-[var(--color-text-secondary)]">
                        {block.startTime} - {block.endTime}
                      </div>
                      <div className="col-span-2 font-medium">{block.label}</div>
                    </div>
                    <button
                      onClick={() => deleteBlock(block.id)}
                      className="p-1.5 opacity-0 group-hover:opacity-100 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-all rounded-md hover:bg-[var(--color-bg-tertiary)]"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <TimeBlockForm onAdd={addBlock} />
          </div>

          {/* Settings Panel */}
          <div className="space-y-6 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] h-fit">
            <h3 className="font-semibold text-lg">Active Days</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Which days should use this schedule?
            </p>
            <div className="space-y-2">
              {DAYS.map((day, idx) => {
                const isActive = dayAssignments[idx] === currentTemplate.id;
                const isTaken = !isActive && dayAssignments[idx] !== undefined;
                return (
                  <button
                    key={day}
                    onClick={() => toggleDayAssignment(idx)}
                    disabled={isTaken}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${isTaken ? 'opacity-50 cursor-not-allowed' : ''}`}
                    style={{
                      borderColor: isActive ? 'var(--color-accent)' : 'var(--color-border)',
                      backgroundColor: isActive ? 'var(--color-accent-muted)' : 'transparent',
                    }}
                  >
                    <span className={isActive ? 'text-[var(--color-accent)] font-medium' : ''}>{day}</span>
                    {isActive && <Check size={18} className="text-[var(--color-accent)]" />}
                    {isTaken && <span className="text-xs text-[var(--color-text-muted)]">Used by another</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-xl">
          Select or create a template to get started.
        </div>
      )}
    </div>
  );
};

// ─── Sub-Component ────────────────────────────────────────────────────────────

const TimeBlockForm: React.FC<{ onAdd: (b: TimeBlock) => void }> = ({ onAdd }) => {
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('10:00');
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState<Category>('Work');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    onAdd({
      id: `blk_${Date.now()}`,
      startTime: start,
      endTime: end,
      label: label.trim(),
      category,
    });
    setLabel('');
    setStart(end); // Auto-advance start time
    
    // Guess next end time (+1 hour)
    const [h, m] = end.split(':').map(Number);
    const nextH = (h + 1) % 24;
    setEnd(`${nextH.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4 mt-6">
      <h4 className="font-medium flex items-center gap-2">
        <Plus size={16} className="text-[var(--color-accent)]" /> Add Time Block
      </h4>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-[var(--color-text-secondary)] mb-1">Start Time</label>
          <input
            type="time"
            value={start}
            onChange={e => setStart(e.target.value)}
            required
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="block text-xs text-[var(--color-text-secondary)] mb-1">End Time</label>
          <input
            type="time"
            value={end}
            onChange={e => setEnd(e.target.value)}
            required
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="block text-xs text-[var(--color-text-secondary)] mb-1">Task / Label</label>
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            placeholder="e.g. Deep Work"
            required
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="block text-xs text-[var(--color-text-secondary)] mb-1">Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value as Category)}
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)]"
          >
            {(Object.keys(CATEGORY_COLORS) as Category[]).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="w-full py-2.5 rounded-lg font-medium text-white transition-colors"
        style={{ backgroundColor: 'var(--color-accent)' }}
      >
        Add Block
      </button>
    </form>
  );
};

export default ScheduleMaker;
