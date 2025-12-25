export type Category = 'Health' | 'Home' | 'Work' | 'Finance' | 'Relationships' | 'Other';

export type Frequency = 'daily' | 'weekly' | 'monthly' | 'custom';

export interface Ping {
  id: string;
  title: string;
  category: Category;
  frequency: Frequency;
  time: string; // HH:mm format
  streak: number;
  lastCompleted: string | null; // ISO Date string
  createdAt: string;
}

export interface PingStats {
  totalCompleted: number;
  currentStreak: number;
  categoryDistribution: { name: string; value: number }[];
  weeklyActivity: { day: string; count: number }[];
}

// Gemini Parsing Response Type
export interface ParsedPingData {
  title: string;
  category: Category;
  frequency: Frequency;
  time: string;
}
