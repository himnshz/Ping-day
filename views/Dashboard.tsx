import React, { useMemo, useState } from 'react';
import { usePings } from '../contexts/PingContext';
import { PingCard } from '../components/PingCard';
import { StatsWidget } from '../components/StatsWidget';
import { Sun, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { pings, toggleComplete, deletePing, stats } = usePings();
  const [filter, setFilter] = useState<'today' | 'all'>('today');

  const filteredPings = useMemo(() => {
    if (filter === 'all') return pings;
    
    // Simple filter for "Today" - In a real app, we'd check frequency logic (e.g. is today Tuesday?)
    // For this demo, we assume all pings are relevant today or are daily.
    return pings;
  }, [pings, filter]);

  // Sort: Incomplete first, then by time
  const sortedPings = useMemo(() => {
    return [...filteredPings].sort((a, b) => {
      const aCompleted = a.lastCompleted && new Date(a.lastCompleted).toDateString() === new Date().toDateString();
      const bCompleted = b.lastCompleted && new Date(b.lastCompleted).toDateString() === new Date().toDateString();
      
      if (aCompleted === bCompleted) {
        return a.time.localeCompare(b.time);
      }
      return aCompleted ? 1 : -1;
    });
  }, [filteredPings]);

  const progress = useMemo(() => {
    const total = pings.length;
    if (total === 0) return 0;
    const completed = pings.filter(p => p.lastCompleted && new Date(p.lastCompleted).toDateString() === new Date().toDateString()).length;
    return Math.round((completed / total) * 100);
  }, [pings]);

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good Morning</h1>
          <p className="text-slate-500 text-sm">You have {progress}% of tasks done.</p>
        </div>
        <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold border-2 border-white shadow-sm">
            PD
        </div>
      </header>

      <StatsWidget stats={stats} />

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
        <button 
          onClick={() => setFilter('today')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'today' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Today's Pings
        </button>
        <button 
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          All Habits
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {sortedPings.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <CheckCircle2 size={48} className="mx-auto mb-4 opacity-20" />
            <p>No pings yet. Add one!</p>
          </div>
        ) : (
          sortedPings.map(ping => (
            <PingCard 
              key={ping.id} 
              ping={ping} 
              onToggle={toggleComplete} 
              onDelete={deletePing} 
            />
          ))
        )}
      </div>
    </div>
  );
};
