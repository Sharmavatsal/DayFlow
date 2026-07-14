import React, { useState } from 'react';
import Sidebar, { TopBar } from './Sidebar';
import { useApp } from '../../context/AppContext';
import DayTracker from '../tracker/DayTracker';
import ScheduleMaker from '../scheduler/ScheduleMaker';
import TodoList from '../todos/TodoList';
import StatsView from '../stats/StatsView';

const Layout: React.FC = () => {
  const { currentView } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'today':     return <DayTracker />;
      case 'scheduler': return <ScheduleMaker />;
      case 'todos':     return <TodoList />;
      case 'stats':     return <StatsView />;
      default:          return <DayTracker />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <TopBar setMobileOpen={setMobileOpen} />
        <div className="flex-1 overflow-y-auto">
          <div key={currentView} className="view-transition h-full">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
