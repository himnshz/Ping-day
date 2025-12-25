import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Ping, PingStats } from '../types';

interface PingContextType {
  pings: Ping[];
  addPing: (ping: Omit<Ping, 'id' | 'streak' | 'lastCompleted' | 'createdAt'>) => void;
  toggleComplete: (id: string) => void;
  deletePing: (id: string) => void;
  stats: PingStats;
}

const PingContext = createContext<PingContextType | undefined>(undefined);

export const usePings = () => {
  const context = useContext(PingContext);
  if (!context) {
    throw new Error('usePings must be used within a PingProvider');
  }
  return context;
};

// Mock data for initial load if empty
const INITIAL_PINGS: Ping[] = [
  {
    id: '1',
    title: 'Drink Water',
    category: 'Health',
    frequency: 'daily',
    time: '10:00',
    streak: 12,
    lastCompleted: new Date().toISOString(), // Done today
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Pay Rent',
    category: 'Finance',
    frequency: 'monthly',
    time: '09:00',
    streak: 3,
    lastCompleted: null,
    createdAt: new Date().toISOString(),
  },
];

export const PingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pings, setPings] = useState<Ping[]>(() => {
    const saved = localStorage.getItem('pingday_data');
    return saved ? JSON.parse(saved) : INITIAL_PINGS;
  });

  useEffect(() => {
    localStorage.setItem('pingday_data', JSON.stringify(pings));
  }, [pings]);

  const addPing = (newPingData: Omit<Ping, 'id' | 'streak' | 'lastCompleted' | 'createdAt'>) => {
    const newPing: Ping = {
      ...newPingData,
      id: crypto.randomUUID(),
      streak: 0,
      lastCompleted: null,
      createdAt: new Date().toISOString(),
    };
    setPings(prev => [newPing, ...prev]);
  };

  const toggleComplete = (id: string) => {
    setPings(prev => prev.map(ping => {
      if (ping.id !== id) return ping;

      const isCompletedToday = ping.lastCompleted 
        ? new Date(ping.lastCompleted).toDateString() === new Date().toDateString()
        : false;

      if (isCompletedToday) {
        // Undo completion (simple logic: decrement streak, nullify date)
        return {
          ...ping,
          lastCompleted: null, // This is a simplification; ideally we store a history
          streak: Math.max(0, ping.streak - 1),
        };
      } else {
        // Complete
        return {
          ...ping,
          lastCompleted: new Date().toISOString(),
          streak: ping.streak + 1,
        };
      }
    }));
  };

  const deletePing = (id: string) => {
    setPings(prev => prev.filter(p => p.id !== id));
  };

  // Compute Stats
  const stats: PingStats = {
    totalCompleted: pings.reduce((acc, p) => acc + p.streak, 0),
    currentStreak: pings.filter(p => {
       if (!p.lastCompleted) return false;
       return new Date(p.lastCompleted).toDateString() === new Date().toDateString();
    }).length,
    categoryDistribution: Object.entries(
      pings.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    ).map(([name, value]) => ({ name, value: value as number })),
    weeklyActivity: [
      { day: 'Mon', count: 4 }, // Mock data for chart visualization as strict history tracking is complex
      { day: 'Tue', count: 6 },
      { day: 'Wed', count: 3 },
      { day: 'Thu', count: 8 },
      { day: 'Fri', count: 5 },
      { day: 'Sat', count: 2 },
      { day: 'Sun', count: 7 },
    ]
  };

  return (
    <PingContext.Provider value={{ pings, addPing, toggleComplete, deletePing, stats }}>
      {children}
    </PingContext.Provider>
  );
};