import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { User, UserRole } from '../types';
import { Users, Search, Plus, Trash2, Edit2, Shield, Mail } from 'lucide-react';

export const Clients: React.FC = () => {
  const [clients, setClients] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Partial<User>>({});

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setLoading(true);
    const allUsers = await api.getUsers();
    setClients(allUsers.filter(u => u.role === UserRole.CLIENTE));
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient.name || !editingClient.email) return;

    await api.saveUser({
        ...editingClient,
        role: UserRole.CLIENTE,
        id: editingClient.id || ''
    } as User);
    
    setIsModalOpen(false);
    setEditingClient({});
    loadClients();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Eliminar este cliente del sistema?')) {
        await api.deleteUser(id);
        loadClients();
    }
  };

  const openModal = (client?: User) => {
      setEditingClient(client || { name: '', email: '' });
      setIsModalOpen(true);
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
            <h2 className="text-3xl font-display font-bold text-white tracking-wide">
                Gestión de <span className="text-cyan-400 drop-shadow-neon-blue">Clientes</span>
            </h2>
            <p className="text-slate-400 text-sm mt-1">Directorio de empresas y hoteles asociados</p>
        </div>
        <button 
            onClick={() => openModal()}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex items-center gap-2"
        >
            <Plus size={20} /> Nuevo Cliente
        </button>
      </div>

      {/* Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-700 mb-8 relative">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search className="text-slate-500" size={20} />
        </div>
        <input
            type="text"
            placeholder="BUSCAR CLIENTE POR NOMBRE O EMAIL..."
            className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-xl focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none font-mono transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-cyan-400 animate-pulse font-mono">CARGANDO DIRECTORIO...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map(client => (
                <div key={client.id} className="group glass-panel p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100"></div>

                    <div className="flex items-start justify-between mb-4 relative z-10">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-cyan-400 font-bold text-xl shadow-lg">
                            {client.name.charAt(0)}
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => openModal(client)} className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-cyan-950/30 rounded-lg transition-colors">
                                <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleDelete(client.id)} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-colors">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-xl font-display font-bold text-white mb-1 truncate">{client.name}</h3>
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                            <Mail size={14} className="text-cyan-600" />
                            <span className="truncate">{client.email}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-800">
                            <Shield size={14} className="text-green-500" />
                            <span className="text-[10px] font-mono text-green-500 uppercase tracking-wider border border-green-900/50 bg-green-900/20 px-2 py-0.5 rounded">
                                {client.role}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
                
                <form onSubmit={handleSave} className="p-8">
                    <h3 className="text-2xl font-display font-bold text-white mb-6">
                        {editingClient.id ? 'Editar Cliente' : 'Nuevo Cliente'}
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-mono text-cyan-500 uppercase mb-1">Nombre Empresa</label>
                            <input 
                                required
                                className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2 rounded-lg focus:border-cyan-500 outline-none"
                                value={editingClient.name}
                                onChange={e => setEditingClient({...editingClient, name: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-mono text-cyan-500 uppercase mb-1">Email Contacto</label>
                            <input 
                                required
                                type="email"
                                className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2 rounded-lg focus:border-cyan-500 outline-none"
                                value={editingClient.email}
                                onChange={e => setEditingClient({...editingClient, email: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 font-bold uppercase text-sm">
                            Cancelar
                        </button>
                        <button type="submit" className="flex-1 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 font-bold uppercase text-sm shadow-lg">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};