import React from 'react';
import { Ping, Category } from '../types';
import { Check, Flame, Clock, Trash2 } from 'lucide-react';

interface PingCardProps {
  ping: Ping;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const categoryColors: Record<Category, string> = {
  Health: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Home: 'bg-orange-100 text-orange-700 border-orange-200',
  Work: 'bg-blue-100 text-blue-700 border-blue-200',
  Finance: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Relationships: 'bg-pink-100 text-pink-700 border-pink-200',
  Other: 'bg-gray-100 text-gray-700 border-gray-200',
};

export const PingCard: React.FC<PingCardProps> = ({ ping, onToggle, onDelete }) => {
  const isCompletedToday = ping.lastCompleted 
    ? new Date(ping.lastCompleted).toDateString() === new Date().toDateString()
    : false;

  return (
    <div className={`relative group flex items-center justify-between p-4 mb-3 rounded-2xl transition-all duration-300 border ${isCompletedToday ? 'bg-slate-50 border-slate-200 opacity-70' : 'bg-white border-slate-100 shadow-sm hover:shadow-md'}`}>
      
      <div className="flex items-center gap-4 flex-1">
        {/* Checkbox / Action Button */}
        <button
          onClick={() => onToggle(ping.id)}
          className={`h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 ${
            isCompletedToday 
              ? 'bg-green-500 text-white scale-95' 
              : 'bg-slate-100 text-slate-300 hover:bg-green-100 hover:text-green-500'
          }`}
        >
          <Check size={24} strokeWidth={3} />
        </button>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${categoryColors[ping.category]}`}>
              {ping.category}
            </span>
            {ping.streak > 0 && (
              <span className="flex items-center text-xs font-semibold text-orange-500">
                <Flame size={12} className="mr-0.5 fill-orange-500" /> {ping.streak}
              </span>
            )}
          </div>
          <h3 className={`font-semibold text-lg leading-tight ${isCompletedToday ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {ping.title}
          </h3>
          <div className="flex items-center text-xs text-slate-500 mt-1">
            <Clock size={12} className="mr-1" />
            {ping.time} • {ping.frequency}
          </div>
        </div>
      </div>

      <button 
        onClick={() => onDelete(ping.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-400 transition-opacity"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};
