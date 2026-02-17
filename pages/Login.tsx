import React, { useState } from 'react';
import { api } from '../services/mockData';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { Lock, Mail, ChevronRight, Activity } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('admin@mail.com');
  const [password, setPassword] = useState('Test123*'); 
  const [loading, setLoading] = useState(false);
  const { login } = useStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const user = await api.login(email);
    setLoading(false);

    if (user) {
      login(user, 'mock-jwt-token-123');
      if (user.role === UserRole.CHOFER) navigate('/delivery');
      else if (user.role === UserRole.DESPACHADOR) navigate('/dispatch');
      else navigate('/');
    } else {
      alert('ACCESS DENIED');
    }
  };

  return (
    <div className="min-h-screen bg-cyber-black flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="glass-panel rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative">
          
          {/* Top Decorative Line */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-green-500 to-purple-500"></div>
          
          <div className="p-8 md:p-10">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center p-4 bg-slate-900 rounded-full mb-4 border border-slate-700 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                    <Activity size={32} className="text-cyan-400" />
                </div>
                <h1 className="text-3xl font-display font-bold text-white tracking-wide">VERDURA<span className="text-cyan-400">PRO</span></h1>
                <p className="text-slate-500 text-sm mt-2 font-mono uppercase tracking-widest">Secure Access Terminal</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1">
                    <label className="text-xs font-mono text-cyan-500 uppercase ml-1">Identity</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-cyan-400 transition-colors">
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            required
                            className="w-full bg-slate-950/50 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(6,182,212,0.2)] outline-none transition-all placeholder-slate-600"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="user@corp.net"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-mono text-cyan-500 uppercase ml-1">Passcode</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-cyan-400 transition-colors">
                            <Lock size={18} />
                        </div>
                        <input
                            type="password"
                            required
                            className="w-full bg-slate-950/50 border border-slate-700 text-white pl-10 pr-4 py-3 rounded-lg focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 focus:shadow-[0_0_10px_rgba(6,182,212,0.2)] outline-none transition-all placeholder-slate-600"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="group w-full bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white py-3 rounded-lg font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                >
                    {loading ? (
                        <span className="animate-pulse">Authenticating...</span>
                    ) : (
                        <>
                            Initialize <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="text-[10px] font-mono text-slate-600 bg-slate-950 p-4 rounded border border-slate-800/50">
                    <p className="font-bold text-slate-400 mb-2 uppercase">Debug Credentials:</p>
                    <div className="grid grid-cols-2 gap-2">
                        <span>ADMIN: admin@mail.com</span>
                        <span>PLANTA: planta@mail.com</span>
                        <span>DESPACHO: desp1@mail.com</span>
                        <span>CHOFER: chofer1@mail.com</span>
                    </div>
                    <p className="mt-2 text-cyan-900">Key: Test123*</p>
                </div>
            </div>
          </div>
        </div>
        
        <p className="text-center text-slate-600 text-xs mt-4 font-mono">v3.1.0 // SECURE CONNECTION ESTABLISHED</p>
      </div>
    </div>
  );
};