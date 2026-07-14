import React from 'react';
import { Flame, Trophy, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getWeekCompletionData, getStreak } from '../../utils/templateUtils';

const StatsView: React.FC = () => {
  const { dailyLogs, templates, dayAssignments } = useApp();

  const weekData = getWeekCompletionData(dailyLogs, templates, dayAssignments);
  const { current, best } = getStreak(dailyLogs, templates, dayAssignments, 0.7);

  const avgCompletion = weekData.length > 0 
    ? Math.round(weekData.reduce((acc, curr) => acc + curr.rate, 0) / weekData.length)
    : 0;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold mb-2">Insights & Stats</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Track your progress and maintain your daily flow.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center gap-5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-warning)]/20 text-[var(--color-warning)]">
            <Flame size={24} />
          </div>
          <div>
            <div className="text-sm text-[var(--color-text-secondary)] font-medium">Current Streak</div>
            <div className="text-3xl font-bold">{current} <span className="text-lg font-normal text-[var(--color-text-muted)]">days</span></div>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center gap-5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-success)]/20 text-[var(--color-success)]">
            <Trophy size={24} />
          </div>
          <div>
            <div className="text-sm text-[var(--color-text-secondary)] font-medium">Best Streak</div>
            <div className="text-3xl font-bold">{best} <span className="text-lg font-normal text-[var(--color-text-muted)]">days</span></div>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center gap-5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-accent)]/20 text-[var(--color-accent)]">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-sm text-[var(--color-text-secondary)] font-medium">Avg Completion (7d)</div>
            <div className="text-3xl font-bold">{avgCompletion}%</div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] space-y-6">
        <h3 className="text-lg font-semibold">Past 7 Days</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }} domain={[0, 100]} />
              <Tooltip 
                cursor={{ fill: 'var(--color-bg-tertiary)' }}
                contentStyle={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--color-text-primary)' }}
                formatter={(val: any) => [`${val}%`, 'Completed']}
              />
              <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                {weekData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.rate >= 70 ? 'var(--color-accent)' : 'var(--color-text-muted)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
