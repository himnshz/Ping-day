import React from 'react';
import { PingStats } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface StatsWidgetProps {
  stats: PingStats;
}

const COLORS = ['#34d399', '#fbbf24', '#60a5fa', '#f87171', '#a78bfa', '#94a3b8'];

export const StatsWidget: React.FC<StatsWidgetProps> = ({ stats }) => {
  const data = stats.categoryDistribution.length > 0 
    ? stats.categoryDistribution 
    : [{ name: 'Empty', value: 1 }];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-6">
      <div className="flex justify-between items-end mb-4">
        <div>
           <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Productivity</h2>
           <p className="text-3xl font-bold text-slate-800">{stats.currentStreak} <span className="text-lg font-normal text-slate-500">active streaks</span></p>
        </div>
        <div className="text-right">
             <div className="text-xs text-slate-400">Total Done</div>
             <div className="font-mono text-xl text-indigo-600 font-bold">{stats.totalCompleted}</div>
        </div>
      </div>

      <div className="h-32 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={35}
              outerRadius={50}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={stats.categoryDistribution.length > 0 ? COLORS[index % COLORS.length] : '#f1f5f9'} />
              ))}
            </Pie>
            <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#475569', fontSize: '12px', fontWeight: 600 }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="ml-4 space-y-1">
             {stats.categoryDistribution.slice(0, 3).map((item, idx) => (
                 <div key={item.name} className="flex items-center text-xs text-slate-500">
                     <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: COLORS[idx % COLORS.length]}}></div>
                     {item.name}
                 </div>
             ))}
        </div>
      </div>
    </div>
  );
};
