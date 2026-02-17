import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { Order, Product, OrderStatus } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, Package, AlertTriangle, Clock, Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [o, p] = await Promise.all([api.getOrders(), api.getProducts()]);
      setOrders(o);
      setProducts(p);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[70vh] space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-700 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-t-4 border-cyan-500 rounded-full animate-spin shadow-[0_0_15px_#06b6d4]"></div>
      </div>
      <p className="text-cyan-400 font-mono text-sm tracking-widest animate-pulse">CARGANDO SISTEMA...</p>
    </div>
  );

  const totalSales = orders.reduce((acc, o) => acc + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== OrderStatus.DELIVERED).length;
  const lowStock = products.filter(p => p.stock < p.minStock).length;
  const completedOrders = orders.filter(o => o.status === OrderStatus.DELIVERED).length;

  const statusData = [
    { name: 'Pendiente', value: orders.filter(o => o.status === OrderStatus.PENDING).length },
    { name: 'En Proceso', value: orders.filter(o => o.status === OrderStatus.PROCESSING).length },
    { name: 'En Ruta', value: orders.filter(o => o.status === OrderStatus.IN_TRANSIT).length },
    { name: 'Entregado', value: orders.filter(o => o.status === OrderStatus.DELIVERED).length },
  ];

  // Neon Colors
  const COLORS = ['#fbbf24', '#3b82f6', '#8b5cf6', '#10b981'];

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-3 rounded shadow-xl">
          <p className="text-slate-200 font-bold mb-1">{label}</p>
          <p className="text-cyan-400 font-mono text-sm">
            {`${payload[0].name} : ${payload[0].value}`}
          </p>
        </div>
      );
    }
    return null;
  };

  const StatCard = ({ title, value, icon: Icon, color, subValue }: any) => (
    <div className="relative group overflow-hidden glass-panel p-6 rounded-2xl hover:border-slate-600 transition-all duration-300">
      <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
        <Icon size={100} />
      </div>
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">{title}</p>
          <h3 className="text-3xl font-display font-bold text-white drop-shadow-md">{value}</h3>
          {subValue && <p className={`text-xs mt-1 ${color} brightness-125 font-bold`}>{subValue}</p>}
        </div>
        <div className={`p-3 rounded-xl bg-slate-800/50 border border-white/5 shadow-lg group-hover:scale-110 transition-transform ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      {/* Bottom Glow Line */}
      <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out bg-current ${color}`} />
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Panel <span className="text-cyan-400">Gerencial</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1">Visión general de operaciones en tiempo real</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-700">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-mono text-green-400">SISTEMA ONLINE</span>
          <span className="text-xs text-slate-600 border-l border-slate-700 pl-2 ml-2">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Ventas Totales" 
          value={`$${totalSales.toLocaleString()}`} 
          icon={TrendingUp} 
          color="text-green-400"
          subValue="+12.5% vs ayer" 
        />
        <StatCard 
          title="Pedidos Activos" 
          value={activeOrders} 
          icon={Clock} 
          color="text-blue-400"
          subValue="Prioridad Alta" 
        />
        <StatCard 
          title="Alertas Stock" 
          value={lowStock} 
          icon={AlertTriangle} 
          color="text-red-400"
          subValue="Requiere atención" 
        />
        <StatCard 
          title="Completados" 
          value={completedOrders} 
          icon={Zap} 
          color="text-purple-400"
          subValue="Eficiencia 98%" 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 shadow-xl min-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display font-semibold text-slate-200">Distribución de Pedidos</h3>
            <div className="flex gap-2">
              {statusData.map((s, i) => (
                <div key={i} className="flex items-center gap-1 text-[10px] text-slate-400">
                  <span className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}}></span>
                  {s.name}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800/60 shadow-xl min-h-[400px]">
          <h3 className="text-lg font-display font-semibold text-slate-200 mb-6">Niveles de Inventario</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                { name: 'Verduras', stock: 500 },
                { name: 'Frutas', stock: 300 },
                { name: 'Hojas', stock: 150 },
                { name: 'Raíces', stock: 200 },
              ]}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
              <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
              <Tooltip content={<CustomTooltip />} cursor={{fill: '#1e293b', opacity: 0.5}} />
              <Bar dataKey="stock" fill="#10B981" radius={[4, 4, 0, 0]}>
                {
                  [...Array(4)].map((_, index) => (
                    <Cell key={`cell-${index}`} fill="url(#colorGradient)" stroke="#059669" strokeWidth={1} />
                  ))
                }
              </Bar>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.3}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};