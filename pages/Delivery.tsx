import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { Order, OrderStatus } from '../types';
import { useStore } from '../store/useStore';
import { Truck, MapPin, CheckSquare, Camera, Navigation, Phone, AlertCircle } from 'lucide-react';

export const Delivery: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useStore();

  useEffect(() => {
    const loadRoutes = async () => {
      const all = await api.getOrders();
      setOrders(all.filter(o => 
        (o.status === OrderStatus.CONSOLIDATED || o.status === OrderStatus.IN_TRANSIT)
      ));
    };
    loadRoutes();
  }, []);

  const startRoute = async (order: Order) => {
    order.status = OrderStatus.IN_TRANSIT;
    await api.updateOrder(order);
    await api.addEvent({
        orderId: order.id,
        event: 'EN_RUTA',
        userId: user?.id || 'sys',
        userName: user?.name || 'System'
    });
    setOrders([...orders]); 
  };

  const completeDelivery = async (order: Order) => {
    const confirm = window.confirm("¿Confirmar entrega con firma digital?");
    if (confirm) {
      order.status = OrderStatus.DELIVERED;
      await api.updateOrder(order);
      await api.addEvent({
          orderId: order.id,
          event: 'ENTREGADO',
          userId: user?.id || 'sys',
          userName: user?.name || 'System'
      });
      setOrders(orders.filter(o => o.id !== order.id));
    }
  };

  return (
    <div className="max-w-lg mx-auto pb-24 relative min-h-[85vh]">
      
      {/* HUD Header */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-900/0 p-1 mb-4 sticky top-0 z-20 backdrop-blur-sm">
          <div className="bg-slate-900/90 border border-slate-700 p-5 rounded-2xl shadow-2xl relative overflow-hidden">
             {/* Scanning Line Effect */}
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-green-500/5 to-transparent animate-scan pointer-events-none"></div>

             <div className="flex justify-between items-start">
                 <div>
                    <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                        <Truck className="text-green-400" /> RUTA ACTIVA
                    </h2>
                    <p className="text-xs font-mono text-slate-400 mt-1 uppercase tracking-widest">Op: {user?.name}</p>
                 </div>
                 <div className="text-right">
                     <div className="text-2xl font-mono font-bold text-green-400">{orders.length}</div>
                     <div className="text-[10px] text-slate-500 uppercase">Pendientes</div>
                 </div>
             </div>
             
             <div className="mt-4 flex gap-2">
                 <div className="bg-slate-800/80 px-3 py-1.5 rounded text-[10px] font-mono text-cyan-400 border border-slate-700 flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
                     GPS: ONLINE
                 </div>
                 <div className="bg-slate-800/80 px-3 py-1.5 rounded text-[10px] font-mono text-slate-300 border border-slate-700">
                     UNIT: CM-92
                 </div>
             </div>
          </div>
      </div>

      <div className="space-y-6 px-1">
        {orders.map((order, idx) => (
            <div key={order.id} className="relative group">
                {/* Connecting Line */}
                {idx !== orders.length - 1 && (
                    <div className="absolute left-6 top-10 bottom-[-24px] w-0.5 bg-slate-800 z-0"></div>
                )}

                <div className={`relative z-10 glass-panel rounded-xl overflow-hidden border transition-all duration-300 ${order.status === OrderStatus.IN_TRANSIT ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'border-slate-700'}`}>
                    
                    {/* Status Strip */}
                    <div className={`h-1 w-full ${order.status === OrderStatus.IN_TRANSIT ? 'bg-green-500 animate-pulse' : 'bg-slate-700'}`}></div>

                    <div className="p-5">
                        <div className="flex justify-between items-start mb-3">
                            <div className="bg-slate-800 px-2 py-1 rounded text-xs font-mono text-slate-400 border border-slate-700">
                                #{idx + 1}
                            </div>
                            {order.status === OrderStatus.IN_TRANSIT && (
                                <span className="text-[10px] font-bold bg-green-900/50 text-green-400 px-2 py-1 rounded border border-green-500/30 animate-pulse">
                                    EN CURSO
                                </span>
                            )}
                        </div>

                        <h3 className="font-display font-bold text-lg text-white mb-1">{order.clientName}</h3>
                        
                        <div className="flex items-start gap-3 text-slate-400 text-sm mb-4 bg-slate-800/30 p-3 rounded-lg border border-slate-700/50">
                            <MapPin size={18} className="text-cyan-500 shrink-0 mt-0.5" />
                            <div>
                                <span className="block text-slate-200">Calle Principal 123, Centro</span>
                                <span className="text-xs text-slate-500">Distancia: 2.4 km</span>
                            </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-xs font-mono text-slate-500 mb-5">
                            <span>{order.items.length} ITEMS</span>
                            <span>ID: {order.id}</span>
                        </div>

                        {order.status === OrderStatus.CONSOLIDATED ? (
                            <button 
                                onClick={() => startRoute(order)}
                                className="w-full bg-slate-800 hover:bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 py-3 rounded-lg font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2"
                            >
                                <Navigation size={18} />
                                Iniciar Ruta
                            </button>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 rounded-lg flex flex-col items-center justify-center p-3 transition-colors">
                                    <Camera size={20} className="mb-1 text-cyan-400" />
                                    <span className="text-[10px] font-bold uppercase">Evidencia</span>
                                </button>
                                <button 
                                    onClick={() => completeDelivery(order)}
                                    className="bg-green-600 hover:bg-green-500 text-white border border-green-400 rounded-lg flex flex-col items-center justify-center p-3 shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all"
                                >
                                    <CheckSquare size={20} className="mb-1" />
                                    <span className="text-[10px] font-bold uppercase">Entregar</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        ))}

        {orders.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 opacity-50">
                <Truck size={64} className="mb-4 text-slate-700" />
                <p className="font-display tracking-widest uppercase">Sin ruta asignada</p>
            </div>
        )}
      </div>

      {/* Floating Action Button (Simulated SOS/Contact) */}
      <button className="fixed bottom-6 right-6 h-14 w-14 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-red-400 hover:scale-110 transition-transform z-30">
        <AlertCircle size={24} />
      </button>
    </div>
  );
};