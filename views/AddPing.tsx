import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePings } from '../contexts/PingContext';
import { Category, Frequency } from '../types';
import { parseNaturalLanguagePing } from '../services/geminiService';
import { Sparkles, ArrowLeft, Mic, Clock, Calendar, Tag, Loader2 } from 'lucide-react';

export const AddPing: React.FC = () => {
  const navigate = useNavigate();
  const { addPing } = usePings();
  
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Health');
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [time, setTime] = useState('09:00');
  const [isManualMode, setIsManualMode] = useState(false);

  const handleMagicParse = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    setError('');

    const result = await parseNaturalLanguagePing(input);
    
    if (result) {
      setTitle(result.title);
      setCategory(result.category);
      setFrequency(result.frequency);
      setTime(result.time);
      setIsManualMode(true); // Switch to review mode
    } else {
      setError('Could not understand that. Try simpler text or manual entry.');
      setIsManualMode(true);
      setTitle(input); // Fallback
    }
    
    setIsProcessing(false);
  };

  const handleSave = () => {
    if (!title) {
      setError('Title is required');
      return;
    }
    addPing({ title, category, frequency, time });
    navigate('/');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isManualMode) {
        handleMagicParse();
    }
  }

  return (
    <div className="min-h-[80vh] flex flex-col animate-in slide-in-from-bottom-10 duration-500">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 text-slate-400 hover:text-slate-800">
          <ArrowLeft />
        </button>
        <h1 className="ml-2 text-xl font-bold text-slate-800">New Reminder</h1>
      </div>

      {!isManualMode ? (
        <div className="flex-1 flex flex-col justify-center">
          <label className="block text-2xl font-semibold text-slate-800 mb-6 leading-relaxed">
            What should I <br/>remind you to do?
          </label>
          
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Water the plants every 3 days at 6pm..."
              className="w-full h-40 p-6 rounded-3xl bg-white border-2 border-transparent focus:border-indigo-500 focus:ring-0 text-xl text-slate-700 placeholder:text-slate-300 shadow-sm resize-none transition-all"
              autoFocus
            />
            <button className="absolute bottom-4 right-4 p-3 bg-slate-100 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
              <Mic size={20} />
            </button>
          </div>

          <div className="mt-8">
            <button 
              onClick={handleMagicParse}
              disabled={isProcessing || !input}
              className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              {isProcessing ? <Loader2 className="animate-spin" /> : <Sparkles size={20} fill="currentColor" />}
              {isProcessing ? 'Thinking...' : 'Create Magic Ping'}
            </button>
            <div className="mt-4 text-center">
                <button onClick={() => setIsManualMode(true)} className="text-sm text-slate-400 font-medium hover:text-slate-600">
                    Or enter manually
                </button>
            </div>
          </div>
          {error && <p className="mt-4 text-center text-red-500 text-sm">{error}</p>}
        </div>
      ) : (
        // Manual / Review Mode
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Title</label>
            <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-2xl font-bold bg-transparent border-b-2 border-slate-200 focus:border-indigo-500 pb-2 focus:outline-none text-slate-800 placeholder-slate-300"
              placeholder="Task Title"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Clock size={12}/> Time</label>
                <input 
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-3 bg-white rounded-xl border border-slate-200 font-mono text-slate-700"
                />
             </div>
             <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Calendar size={12}/> Frequency</label>
                <select 
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as Frequency)}
                    className="w-full p-3 bg-white rounded-xl border border-slate-200 text-slate-700"
                >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="custom">Custom</option>
                </select>
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Tag size={12}/> Category</label>
            <div className="flex flex-wrap gap-2">
                {(['Health', 'Home', 'Work', 'Finance', 'Relationships', 'Other'] as Category[]).map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
          </div>

          <div className="pt-8">
            <button 
                onClick={handleSave}
                className="w-full py-4 rounded-2xl bg-black text-white font-bold text-lg shadow-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
            >
                Confirm & Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
