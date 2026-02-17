import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { Order, OrderStatus } from '../types';
import { useStore } from '../store/useStore';
import { CheckCircle, Circle, Package, BoxSelect } from 'lucide-react';

export const Dispatch: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user } = useStore();

  useEffect(() => {
    const loadOrders = async () => {
      const allOrders = await api.getOrders();
      setOrders(allOrders.filter(o => 
        (o.status === OrderStatus.PENDING || o.status === OrderStatus.PROCESSING)
      ));
    };
    loadOrders();
  }, []);

  const handlePickItem = async (orderId: string, productIndex: number) => {
    const updatedOrders = [...orders];
    const order = updatedOrders.find(o => o.id === orderId);
    if (!order) return;

    order.items[productIndex].picked = !order.items[productIndex].picked;
    
    const allPicked = order.items.every(i => i.picked);
    if (allPicked && order.status !== OrderStatus.PROCESSING) {
      order.status = OrderStatus.PROCESSING;
      await api.addEvent({
        orderId: order.id,
        event: 'PREPARADO',
        userId: user?.id || 'sys',
        userName: user?.name || 'System'
      });
    }

    setOrders(updatedOrders);
    await api.updateOrder(order);
  };

  const markReadyForRoute = async (order: Order) => {
    order.status = OrderStatus.CONSOLIDATED;
    await api.updateOrder(order);
    await api.addEvent({
      orderId: order.id,
      event: 'CONSOLIDADO',
      userId: user?.id || 'sys',
      userName: user?.name || 'System'
    });
    setOrders(orders.filter(o => o.id !== order.id));
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-wide">
            Centro de <span className="text-purple-400 drop-shadow-neon-purple">Despacho</span>
          </h2>
          <p className="text-slate-400 font-mono text-sm mt-1">Terminal ID: {user?.id.toUpperCase()}</p>
        </div>
        <div className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-lg text-xs font-mono text-cyan-400">
            PENDIENTES: {orders.length}
        </div>
      </div>

      <div className="grid gap-6">
        {orders.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-20 glass-panel rounded-2xl border-dashed border-2 border-slate-700">
             <div className="bg-slate-800/50 p-6 rounded-full mb-4">
                <Package size={48} className="text-slate-500" />
             </div>
             <p className="text-slate-300 font-display text-lg">Sin tareas asignadas</p>
             <p className="text-slate-500 text-sm">Sistema en espera...</p>
           </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="glass-panel rounded-xl overflow-hidden border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 shadow-lg">
              {/* Card Header */}
              <div className="p-4 bg-slate-900/80 border-b border-slate-700 flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="bg-purple-900/30 p-2 rounded-lg border border-purple-500/30">
                        <BoxSelect className="text-purple-400" />
                    </div>
                    <div>
                        <h3 className="font-display font-bold text-lg text-white">{order.clientName}</h3>
                        <span className="text-xs text-cyan-500 font-mono tracking-wider">{order.id}</span>
                    </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                    order.status === OrderStatus.PENDING 
                        ? 'bg-yellow-900/20 text-yellow-400 border-yellow-500/50' 
                        : 'bg-blue-900/20 text-blue-400 border-blue-500/50'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Checklist */}
              <div className="p-4 space-y-2 bg-gradient-to-b from-slate-900/40 to-slate-900/10">
                {order.items.map((item, idx) => (
                  <div 
                    key={`${order.id}-${idx}`} 
                    onClick={() => handlePickItem(order.id, idx)}
                    className={`group flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      item.picked 
                        ? 'bg-green-900/10 border-green-500/30' 
                        : 'bg-slate-800/40 hover:bg-slate-800 border-slate-700 hover:border-cyan-500/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {item.picked ? (
                        <CheckCircle className="text-green-400 drop-shadow-[0_0_5px_#4ade80]" size={24} />
                      ) : (
                        <Circle className="text-slate-500 group-hover:text-cyan-400 transition-colors" size={24} />
                      )}
                      <div>
                        <p className={`font-medium font-display ${item.picked ? 'text-slate-500 line-through' : 'text-slate-200 group-hover:text-white'}`}>
                          {item.productName}
                        </p>
                        <p className="text-xs text-slate-500 font-mono">
                          ID: {item.productId.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div className={`text-sm font-bold font-mono px-3 py-1 rounded ${item.picked ? 'bg-green-900/20 text-green-500' : 'bg-slate-900 text-slate-300'}`}>
                        {item.quantity} UN
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Footer */}
              <div className="p-4 bg-slate-900/80 border-t border-slate-700 flex justify-end">
                <button
                  disabled={!order.items.every(i => i.picked)}
                  onClick={() => markReadyForRoute(order)}
                  className={`px-6 py-3 rounded-lg font-bold font-display flex items-center gap-2 transition-all duration-300 ${
                    order.items.every(i => i.picked)
                      ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  }`}
                >
                  <Package size={20} />
                  {order.items.every(i => i.picked) ? 'CONFIRMAR PACKING' : 'PENDIENTE'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};