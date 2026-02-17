import React, { useEffect, useState } from 'react';
import { api } from '../services/mockData';
import { Product } from '../types';
import { Boxes, Search, Plus, AlertTriangle, Tag, Trash2, Edit2 } from 'lucide-react';

export const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product>>({});

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    const data = await api.getProducts();
    setProducts(data);
    setLoading(false);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct.name) return;

    // Use a placeholder image if none provided
    const productToSave = {
        ...editingProduct,
        imageUrl: editingProduct.imageUrl || `https://picsum.photos/200/200?random=${Date.now()}`
    } as Product;

    await api.saveProduct(productToSave);
    setIsModalOpen(false);
    setEditingProduct({});
    loadProducts();
  };

  const handleDelete = async (id: string) => {
      if (window.confirm('¿Borrar producto del inventario?')) {
          await api.deleteProduct(id);
          loadProducts();
      }
  };

  const openModal = (product?: Product) => {
      setEditingProduct(product || { 
          name: '', category: 'Verduras', unit: 'kg', price: 0, stock: 0, minStock: 10 
      });
      setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
       {/* Header */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
            <h2 className="text-3xl font-display font-bold text-white tracking-wide">
                Control de <span className="text-green-400 drop-shadow-neon-green">Inventario</span>
            </h2>
            <p className="text-slate-400 text-sm mt-1">Gestión de stock, precios y mermas</p>
        </div>
        <button 
            onClick={() => openModal()}
            className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all flex items-center gap-2"
        >
            <Plus size={20} /> Nuevo Producto
        </button>
      </div>

      {/* Stats/Filter Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-700 mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-slate-500" size={20} />
            </div>
            <input
                type="text"
                placeholder="BUSCAR PRODUCTO..."
                className="w-full pl-10 pr-4 py-2 bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-lg focus:ring-1 focus:ring-green-500 outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <div className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-700 whitespace-nowrap">
                <span className="text-slate-400 text-xs uppercase mr-2">Total Items</span>
                <span className="text-white font-bold">{products.length}</span>
            </div>
            <div className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-700 whitespace-nowrap">
                <span className="text-slate-400 text-xs uppercase mr-2">Bajo Stock</span>
                <span className="text-red-400 font-bold">{products.filter(p => p.stock < p.minStock).length}</span>
            </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => {
            const isLowStock = product.stock < product.minStock;
            const stockPercent = Math.min((product.stock / (product.minStock * 3)) * 100, 100);
            
            return (
                <div key={product.id} className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden group ${isLowStock ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-slate-700 hover:border-green-500/50'}`}>
                    <div className="h-40 w-full relative overflow-hidden bg-slate-900">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white border border-white/10">
                            {product.category}
                        </div>
                        {isLowStock && (
                            <div className="absolute top-2 left-2 bg-red-600/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white flex items-center gap-1 animate-pulse">
                                <AlertTriangle size={12} /> BAJO STOCK
                            </div>
                        )}
                    </div>

                    <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-display font-bold text-lg text-white leading-tight">{product.name}</h3>
                            <div className="flex gap-1">
                                <button onClick={() => openModal(product)} className="text-slate-400 hover:text-green-400 p-1"><Edit2 size={16}/></button>
                                <button onClick={() => handleDelete(product.id)} className="text-slate-400 hover:text-red-400 p-1"><Trash2 size={16}/></button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                            <Tag size={14} className="text-green-500" />
                            <span className="font-mono">${product.price.toLocaleString()} / {product.unit}</span>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono uppercase text-slate-500">
                                <span>Stock: {product.stock}</span>
                                <span>Min: {product.minStock}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full transition-all duration-1000 ${isLowStock ? 'bg-red-500' : 'bg-green-500'}`} 
                                    style={{ width: `${stockPercent}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>

       {/* Modal */}
       {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden">
                <form onSubmit={handleSave} className="p-8">
                    <h3 className="text-2xl font-display font-bold text-white mb-6">
                        {editingProduct.id ? 'Editar Producto' : 'Nuevo Producto'}
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="label-cyber">Nombre Producto</label>
                            <input 
                                required
                                className="input-cyber w-full"
                                value={editingProduct.name}
                                onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="label-cyber">Categoría</label>
                            <select 
                                className="input-cyber w-full"
                                value={editingProduct.category}
                                onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                            >
                                <option>Verduras</option>
                                <option>Frutas</option>
                                <option>Hojas</option>
                                <option>Raíces</option>
                            </select>
                        </div>
                        <div>
                            <label className="label-cyber">Unidad</label>
                            <select 
                                className="input-cyber w-full"
                                value={editingProduct.unit}
                                onChange={e => setEditingProduct({...editingProduct, unit: e.target.value as any})}
                            >
                                <option value="kg">KG</option>
                                <option value="unidad">Unidad</option>
                                <option value="malla">Malla</option>
                            </select>
                        </div>
                        <div>
                            <label className="label-cyber">Precio ($)</label>
                            <input 
                                type="number"
                                className="input-cyber w-full"
                                value={editingProduct.price}
                                onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                            />
                        </div>
                         <div>
                            <label className="label-cyber">Stock Actual</label>
                            <input 
                                type="number"
                                className="input-cyber w-full"
                                value={editingProduct.stock}
                                onChange={e => setEditingProduct({...editingProduct, stock: Number(e.target.value)})}
                            />
                        </div>
                        <div>
                            <label className="label-cyber">Stock Mínimo</label>
                            <input 
                                type="number"
                                className="input-cyber w-full"
                                value={editingProduct.minStock}
                                onChange={e => setEditingProduct({...editingProduct, minStock: Number(e.target.value)})}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn-cancel flex-1">
                            Cancelar
                        </button>
                        <button type="submit" className="btn-save flex-1 bg-green-600 hover:bg-green-500">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
            <style>{`
                .label-cyber { @apply block text-xs font-mono text-green-500 uppercase mb-1; }
                .input-cyber { @apply bg-slate-950 border border-slate-800 text-white px-4 py-2 rounded-lg focus:border-green-500 outline-none transition-colors; }
                .btn-cancel { @apply py-3 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 font-bold uppercase text-sm; }
                .btn-save { @apply py-3 text-white rounded-lg font-bold uppercase text-sm shadow-lg; }
            `}</style>
        </div>
      )}
    </div>
  );
};