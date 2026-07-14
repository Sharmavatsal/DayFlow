import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TodoItem } from './TodoItem';
import type { Priority, Todo } from '../../types';

const TodoList: React.FC = () => {
  const { todos, setTodos } = useApp();
  const [filter, setFilter] = useState<'All' | 'Active' | 'Completed'>('All');
  
  // Form state
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTodo: Todo = {
      id: `todo_${Date.now()}`,
      text: text.trim(),
      completed: false,
      priority,
      dueDate: dueDate || undefined,
      createdAt: new Date().toISOString(),
    };

    setTodos([newTodo, ...todos]);
    setText('');
    setPriority('Medium');
    setDueDate('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  // Sort: Active first, then by priority (High > Medium > Low), then by date
  const priorityWeight = { High: 3, Medium: 2, Low: 1 };
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (priorityWeight[a.priority] !== priorityWeight[b.priority]) {
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
    return 0; // fallback to creation order
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold mb-2">To-Do List</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Manage standalone tasks that aren't tied to a specific time block.
        </p>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-4">
        <h4 className="font-medium flex items-center gap-2">
          <Plus size={16} className="text-[var(--color-accent)]" /> Add New Task
        </h4>
        
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="What needs to be done?"
            required
            className="flex-1 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--color-accent)]"
          />
          
          <div className="flex gap-4">
            <select
              value={priority}
              onChange={e => setPriority(e.target.value as Priority)}
              className="bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)] min-w-[100px]"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
            
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-accent)]"
            />
            
            <button
              type="submit"
              className="px-6 py-2 rounded-lg font-medium text-white transition-colors whitespace-nowrap"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Add Task
            </button>
          </div>
        </div>
      </form>

      {/* Filters */}
      <div className="flex gap-2 border-b border-[var(--color-border)] pb-2">
        {['All', 'Active', 'Completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
              filter === f ? 'text-[var(--color-accent)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] border-b-0' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {sortedTodos.length === 0 ? (
          <div className="p-12 text-center rounded-xl border-2 border-dashed border-[var(--color-border)] text-[var(--color-text-secondary)]">
            No tasks found. You're all caught up!
          </div>
        ) : (
          sortedTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;
