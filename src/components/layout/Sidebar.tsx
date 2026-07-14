import React from 'react';
import { LayoutDashboard, CalendarDays, ListTodo, BarChart2, Menu, X, Zap } from 'lucide-react';
import type { View } from '../../types';
import { useApp } from '../../context/AppContext';

interface NavItem {
  id: View;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'today', label: 'Today', icon: LayoutDashboard },
  { id: 'scheduler', label: 'Schedule Maker', icon: CalendarDays },
  { id: 'todos', label: 'To-Do List', icon: ListTodo },
  { id: 'stats', label: 'Stats', icon: BarChart2 },
];

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { currentView, setCurrentView } = useApp();

  const handleNav = (view: View) => {
    setCurrentView(view);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderRight: '1px solid var(--color-border)',
        }}
        className={`
          fixed left-0 top-0 h-full w-60 z-30 flex flex-col
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 px-6 py-5"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'var(--color-accent-muted)' }}
          >
            <Zap size={16} style={{ color: 'var(--color-accent)' }} />
          </div>
          <span className="text-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            DayFlow
          </span>
          <button
            className="ml-auto lg:hidden"
            onClick={() => setMobileOpen(false)}
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = currentView === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{
                  backgroundColor: isActive ? 'var(--color-accent-muted)' : 'transparent',
                  color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-bg-tertiary)';
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-primary)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-secondary)';
                  }
                }}
              >
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          className="px-6 py-4 text-xs"
          style={{
            borderTop: '1px solid var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          Your personal daily planner
        </div>
      </aside>
    </>
  );
};

interface TopBarProps {
  setMobileOpen: (v: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ setMobileOpen }) => (
  <div
    className="lg:hidden flex items-center gap-3 px-4 py-3 sticky top-0 z-10"
    style={{
      backgroundColor: 'var(--color-bg-secondary)',
      borderBottom: '1px solid var(--color-border)',
    }}
  >
    <button onClick={() => setMobileOpen(true)} style={{ color: 'var(--color-text-secondary)' }}>
      <Menu size={22} />
    </button>
    <div className="flex items-center gap-2">
      <Zap size={18} style={{ color: 'var(--color-accent)' }} />
      <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>DayFlow</span>
    </div>
  </div>
);

export default Sidebar;
