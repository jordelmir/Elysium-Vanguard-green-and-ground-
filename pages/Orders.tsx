import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { Order, OrderStatus } from '../types';
import { ClipboardList, Search, Calendar, Package } from 'lucide-react';

export const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    let res = orders;
    if (statusFilter !== 'ALL') {
        res = res.filter(o => o.status === statusFilter);
    }
    if (search) {
        res = res.filter(o => o.clientName.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search));
    }
    setFilteredOrders(res);
  }, [orders, statusFilter, search]);

  const loadOrders = async () => {
    const data = await api.getOrders();
    setOrders(data);
  };

  const getStatusColor = (status: OrderStatus) => {
      switch(status) {
          case OrderStatus.PENDING: return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/50';
          case OrderStatus.PROCESSING: return 'text-blue-400 bg-blue-900/20 border-blue-500/50';
          case OrderStatus.CONSOLIDATED: return 'text-purple-400 bg-purple-900/20 border-purple-500/50';
          case OrderStatus.IN_TRANSIT: return 'text-cyan-400 bg-cyan-900/20 border-cyan-500/50 animate-pulse';
          case OrderStatus.DELIVERED: return 'text-green-400 bg-green-900/20 border-green-500/50';
          default: return 'text-slate-400';
      }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[calc(100vh-8rem)]">
        
        {/* Left List - Mobile: Fixed Height Scrollable, Desktop: Full Height */}
        <div className="w-full lg:w-4/12 flex flex-col gap-4 h-[500px] lg:h-auto shrink-0">
             {/* Header & Controls */}
            <div className="shrink-0">
                <h2 className="text-2xl font-display font-bold text-white mb-4">Pedidos <span className="text-yellow-400">Activos</span></h2>
                
                <div className="flex flex-col sm:flex-row gap-2 mb-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                        <input 
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-yellow-500 outline-none transition-colors"
                            placeholder="Buscar pedido..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <select 
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-yellow-500"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                    >
                        <option value="ALL">Todos</option>
                        {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            {/* List Scroll Area */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar bg-slate-950/30 p-2 rounded-xl border border-slate-800/50">
                {filteredOrders.length === 0 ? (
                   <div className="text-center py-10 text-slate-500">No se encontraron pedidos.</div>
                ) : (
                  filteredOrders.map(order => (
                      <div 
                          key={order.id}
                          onClick={() => setSelectedOrder(order)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 group relative overflow-hidden ${
                              selectedOrder?.id === order.id 
                              ? 'bg-slate-800 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)] z-10' 
                              : 'bg-slate-900/50 border-slate-700 hover:bg-slate-800'
                          }`}
                      >
                          {selectedOrder?.id === order.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>}
                          
                          <div className="flex justify-between items-start mb-2 pl-2">
                              <span className="font-mono text-xs text-slate-500">#{order.id}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(order.status)}`}>
                                  {order.status}
                              </span>
                          </div>
                          <h4 className="font-bold text-white mb-1 pl-2 group-hover:text-yellow-400 transition-colors truncate">{order.clientName}</h4>
                          <div className="flex justify-between items-center text-xs text-slate-400 pl-2">
                              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                              <span className="font-mono text-white font-bold">${order.total.toLocaleString()}</span>
                          </div>
                      </div>
                  ))
                )}
            </div>
        </div>

        {/* Right Details - Mobile: Stacks below list, Desktop: Takes remaining width */}
        <div className="flex-1 glass-panel rounded-2xl border border-slate-700 p-4 md:p-8 shadow-2xl relative overflow-hidden flex flex-col min-h-[500px]">
            {selectedOrder ? (
                <div className="w-full h-full flex flex-col animate-fade-in-up">
                    <div className="flex flex-col md:flex-row justify-between items-start border-b border-slate-700 pb-6 mb-6 gap-4">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-white">{selectedOrder.clientName}</h2>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-slate-400">
                                <span className="flex items-center gap-1 text-xs font-mono bg-slate-900 px-2 py-1 rounded"><Package size={14} className="text-cyan-400"/> {selectedOrder.id}</span>
                                <span className="flex items-center gap-1 text-xs font-mono bg-slate-900 px-2 py-1 rounded"><Calendar size={14} className="text-purple-400"/> {new Date(selectedOrder.deliveryDate).toLocaleDateString()}</span>
                            </div>
                        </div>
                        <div className="text-left md:text-right w-full md:w-auto bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                             <div className="text-xs text-slate-400 uppercase tracking-widest">Total Estimado</div>
                             <div className="text-2xl font-mono font-bold text-yellow-400 drop-shadow-neon-yellow">
                                 ${selectedOrder.total.toLocaleString()}
                             </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full text-left min-w-[300px]">
                            <thead>
                                <tr className="text-xs font-mono text-slate-500 uppercase border-b border-slate-800">
                                    <th className="pb-3 pl-2">Producto</th>
                                    <th className="pb-3 text-right">Cant</th>
                                    <th className="pb-3 text-center pr-2">Check</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {selectedOrder.items.map((item, idx) => (
                                    <tr key={idx} className="group hover:bg-slate-800/30 transition-colors">
                                        <td className="py-4 pl-2 text-slate-200 font-medium group-hover:text-white">{item.productName}</td>
                                        <td className="py-4 text-right text-mono text-cyan-400 font-bold">{item.quantity}</td>
                                        <td className="py-4 text-center pr-2">
                                            {item.picked ? (
                                                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500/20 border border-green-500 text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]">
                                                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                </div>
                                            ) : (
                                                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 border border-slate-600"></div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                            <div>
                              <p className="text-[10px] uppercase text-slate-500 mb-1 tracking-wider">Despachador</p>
                              <p className="text-sm text-white font-mono">{selectedOrder.assignedDispatcherId ? 'Juan Despacho' : '---'}</p>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 border border-slate-700">DP</div>
                        </div>
                        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between group hover:border-purple-500/30 transition-colors">
                            <div>
                              <p className="text-[10px] uppercase text-slate-500 mb-1 tracking-wider">Conductor</p>
                              <p className="text-sm text-white font-mono">{selectedOrder.assignedDriverId ? 'Carlos Chofer' : '---'}</p>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 border border-slate-700">DR</div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-40 py-20">
                    <div className="p-6 bg-slate-800 rounded-full mb-6 shadow-xl">
                      <ClipboardList size={64} className="text-slate-400" />
                    </div>
                    <h3 className="text-xl text-white font-display font-bold uppercase tracking-widest mb-2">Vista de Detalles</h3>
                    <p className="text-slate-400 max-w-xs text-sm">Selecciona un pedido de la lista para ver su contenido, estado y asignaciones en tiempo real.</p>
                </div>
            )}
        </div>
    </div>
  );
};