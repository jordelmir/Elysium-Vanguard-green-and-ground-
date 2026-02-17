import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  Users, 
  ClipboardList, 
  LogOut, 
  Menu, 
  Map,
  Boxes,
  Activity,
  X
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, sidebarOpen, toggleSidebar } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Auto-close sidebar on route change on mobile
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile && sidebarOpen) {
      toggleSidebar();
    }
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const NavItem = ({ to, icon: Icon, label, roles }: { to: string, icon: any, label: string, roles: UserRole[] }) => {
    if (!roles.includes(user.role)) return null;
    const active = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`group flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-300 relative overflow-hidden rounded-r-full mr-2 ${
          active 
            ? 'text-cyan-400 bg-cyan-950/30 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
            : 'text-slate-400 hover:text-cyan-200 hover:bg-slate-800/50 border-l-4 border-transparent'
        }`}
      >
        <Icon size={20} className={`transition-transform duration-300 ${active ? 'scale-110 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]' : 'group-hover:scale-110'}`} />
        {sidebarOpen && <span className="font-display tracking-wide">{label}</span>}
        
        {/* Hover glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
      </Link>
    );
  };

  return (
    <div className="flex h-screen bg-cyber-black text-slate-200 overflow-hidden relative selection:bg-cyan-500/30">
      
      {/* Background Grid Decoration */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Fixed on Mobile, Relative on Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 h-full
        md:relative
        bg-cyber-dark/95 md:bg-cyber-dark/80 backdrop-blur-xl border-r border-slate-800 
        transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-2xl
        ${sidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full md:translate-x-0 md:w-20'}
        flex flex-col
      `}>
        <div className="h-20 flex items-center justify-center border-b border-slate-800/60 relative overflow-hidden shrink-0">
            {/* Logo Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
            
            {/* Close button for mobile inside sidebar */}
            <button 
              onClick={toggleSidebar} 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 md:hidden hover:text-white"
            >
              <X size={20} />
            </button>

          {sidebarOpen ? (
            <div className="text-center">
              <h1 className="text-2xl font-bold tracking-wider font-display text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                VERDURA<span className="text-white">PRO</span>
              </h1>
              <span className="text-[10px] tracking-[0.3em] text-slate-500 uppercase block mt-1">Enterprise OS</span>
            </div>
          ) : (
            <Activity className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" size={32} />
          )}
        </div>

        <nav className="flex-1 py-6 overflow-y-auto overflow-x-hidden space-y-1 custom-scrollbar">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" roles={[UserRole.ADMIN, UserRole.JEFE_PLANTA]} />
          <NavItem to="/orders" icon={ClipboardList} label="Pedidos" roles={[UserRole.ADMIN, UserRole.JEFE_PLANTA, UserRole.CLIENTE]} />
          <NavItem to="/inventory" icon={Boxes} label="Inventario" roles={[UserRole.ADMIN, UserRole.JEFE_PLANTA]} />
          <NavItem to="/dispatch" icon={Package} label="Despacho" roles={[UserRole.ADMIN, UserRole.DESPACHADOR, UserRole.JEFE_PLANTA]} />
          <NavItem to="/delivery" icon={Truck} label="Rutas y Entregas" roles={[UserRole.ADMIN, UserRole.CHOFER]} />
          <NavItem to="/tracking" icon={Map} label="Trazabilidad" roles={[UserRole.ADMIN, UserRole.JEFE_PLANTA, UserRole.CLIENTE]} />
          <NavItem to="/clients" icon={Users} label="Clientes" roles={[UserRole.ADMIN]} />
        </nav>

        <div className="p-4 border-t border-slate-800/60 shrink-0">
          <button 
            onClick={handleLogout}
            className="group flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-all"
          >
            <LogOut size={20} className="group-hover:text-red-500 transition-colors" />
            {sidebarOpen && <span className="font-display">Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10 w-full">
        <header className="h-16 md:h-20 bg-cyber-black/70 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 md:px-8 shrink-0">
          <button onClick={toggleSidebar} className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-200 font-display tracking-wide">{user.name}</p>
              <div className="flex items-center justify-end gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                <p className="text-xs text-cyan-500 font-mono uppercase">{user.role}</p>
              </div>
            </div>
            <div className="relative cursor-pointer group">
              <div className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-cyan-400 font-bold border border-slate-600 shadow-lg ring-2 ring-transparent group-hover:ring-cyan-500/50 transition-all">
                {user.name.charAt(0)}
              </div>
              <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-cyber-black rounded-full shadow-[0_0_8px_#22c55e]"></div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-3 md:p-8 scroll-smooth">
          <div className="max-w-[1600px] mx-auto animate-fade-in-up pb-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};