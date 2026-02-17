import React, { useState } from 'react';
import { api } from '../services/mockData';
import { TrackingEvent } from '../types';
import { Search, MapPin, Clock, User, Radio, Target } from 'lucide-react';

export const Tracking: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [events, setEvents] = useState<TrackingEvent[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    const res = await api.getEvents(orderId);
    setEvents(res.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    setSearched(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-slate-900 rounded-full border border-slate-700 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <Radio className="text-cyan-400 animate-pulse" size={32} />
        </div>
        <h2 className="text-4xl font-display font-bold text-white tracking-tight">Trazabilidad <span className="text-cyan-500">Live</span></h2>
        <p className="text-slate-400 mt-2 font-mono text-sm">Sistema de rastreo satelital y eventos logísticos</p>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700 shadow-2xl mb-12 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#4ade80 1px, transparent 1px), linear-gradient(90deg, #4ade80 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <form onSubmit={handleSearch} className="relative z-10 flex gap-4 flex-col sm:flex-row">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Target className="text-slate-500" size={20} />
            </div>
            <input
              type="text"
              placeholder="INGRESA CÓDIGO ORDEN (EJ: ORD-001)"
              className="w-full pl-12 pr-4 py-4 bg-slate-950/80 border border-slate-700 text-white placeholder-slate-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none font-mono uppercase tracking-wider transition-all"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
          </div>
          <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2">
            <Search size={20} />
            Scan
          </button>
        </form>
      </div>

      {searched && (
        <div className="animate-fade-in-up">
            {events.length === 0 ? (
                <div className="text-center py-12 glass-panel rounded-xl border border-slate-800 border-dashed">
                    <p className="text-slate-500 font-mono">NO DATA FOUND FOR: <span className="text-red-400">{orderId}</span></p>
                </div>
            ) : (
                <div className="relative">
                    {/* Center Line */}
                    <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent opacity-30"></div>

                    <div className="space-y-12">
                        {events.map((event, idx) => (
                            <div key={event.id} className={`flex flex-col sm:flex-row items-center w-full ${idx % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                                
                                {/* Content Side */}
                                <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                                    <div className={`glass-panel p-5 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-colors shadow-lg relative group ${idx === 0 ? 'shadow-[0_0_20px_rgba(16,185,129,0.15)] border-green-500/30' : ''}`}>
                                        {/* Triangle pointer */}
                                        <div className={`hidden sm:block absolute top-1/2 -mt-2 w-4 h-4 bg-slate-800 border-l border-t border-slate-700 transform rotate-45 ${idx % 2 === 0 ? '-left-2' : '-right-2'}`}></div>
                                        
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className={`text-lg font-display font-bold ${idx === 0 ? 'text-green-400' : 'text-white'}`}>
                                                {event.event}
                                            </h4>
                                            {idx === 0 && <span className="animate-pulse w-2 h-2 bg-green-500 rounded-full"></span>}
                                        </div>

                                        <div className="space-y-2 text-sm text-slate-400">
                                            <div className="flex items-center gap-2">
                                                <User size={14} className="text-cyan-500" />
                                                <span className="font-mono text-xs uppercase">{event.userName}</span>
                                            </div>
                                            <div className="flex items-center gap-2 bg-slate-900/50 p-2 rounded border border-slate-700/50">
                                                <Clock size={14} className="text-purple-400" />
                                                <span className="font-mono text-xs">{new Date(event.timestamp).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-4 sm:left-1/2 w-8 h-8 -ml-4 flex items-center justify-center">
                                    <div className={`w-4 h-4 rounded-full border-2 ${idx === 0 ? 'bg-green-500 border-green-300 shadow-[0_0_10px_#22c55e]' : 'bg-slate-900 border-slate-600'} z-10`}></div>
                                </div>
                                
                                {/* Empty Side for Balance */}
                                <div className="hidden sm:block w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};