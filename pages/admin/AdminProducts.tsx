import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Product } from '../../types';
import { Button } from '../../components/ui/Button';
import { Plus, Edit2, Trash2, X, Search, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    description: '',
    price: 0,
    stock: 0,
    categoryId: 1,
    image: '',
    tags: [],
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    const data = await api.products.list();
    setProducts(data);
    setLoading(false);
  };

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to remove this item from the armory?')) {
      await api.products.delete(id);
      await loadProducts();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingProduct) {
        await api.products.update(editingProduct.id, formData);
      } else {
        await api.products.create({
            ...formData as Product,
            slug: formData.title?.toLowerCase().replace(/ /g, '-') || 'product',
            categoryId: formData.categoryId || 1
        });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ title: '', description: '', price: 0, stock: 0, categoryId: 1, image: '', tags: [] });
      await loadProducts();
    } catch (error) {
      console.error("Operation failed", error);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-serif font-bold text-white">Armory Management</h1>
            <p className="text-zinc-500 text-sm">Manage equipment inventory and specifications.</p>
        </div>
        <Button onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add New Equipment
        </Button>
      </div>

      <div className="bg-dark-800 border border-zinc-800 p-4 mb-6 flex items-center gap-4">
        <Search className="text-zinc-500 w-5 h-5" />
        <input 
            type="text" 
            placeholder="Search inventory by name or SKU..." 
            className="bg-transparent border-none outline-none text-white w-full placeholder-zinc-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-zinc-500">Loading armory data...</div>
      ) : (
        <div className="overflow-x-auto bg-dark-800 border border-zinc-800">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-900/50 text-gold-500 uppercase tracking-wider font-bold border-b border-zinc-800">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price (NGN)</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-900 border border-zinc-700 flex-shrink-0">
                        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <p className="font-bold text-white">{product.title}</p>
                        <p className="text-xs">{product.tags.join(', ')}</p>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-zinc-300">
                    {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(product.price)}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock < 10 ? 'bg-red-900/30 text-red-500' : 'bg-green-900/30 text-green-500'}`}>
                        {product.stock} UNITS
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                        <button onClick={() => handleEdit(product)} className="p-2 hover:bg-gold-500/20 text-zinc-400 hover:text-gold-500 rounded transition-colors">
                            <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-red-900/20 text-zinc-400 hover:text-red-500 rounded transition-colors">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-dark-900 border border-zinc-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
                <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                    <h2 className="text-xl font-serif font-bold text-white">
                        {editingProduct ? 'Edit Equipment' : 'Add New Equipment'}
                    </h2>
                    <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Product Name</label>
                            <input 
                                required
                                className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Price (NGN)</label>
                            <input 
                                required
                                type="number"
                                className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Description</label>
                            <textarea 
                                required
                                rows={3}
                                className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Stock Quantity</label>
                            <input 
                                required
                                type="number"
                                className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                value={formData.stock}
                                onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                            />
                        </div>
                         <div>
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Category ID</label>
                            <select 
                                className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                value={formData.categoryId || 1}
                                onChange={e => setFormData({...formData, categoryId: Number(e.target.value)})}
                            >
                                <option value={1}>Stun / Spray</option>
                                <option value={2}>Tactical Tools</option>
                                <option value={3}>Body Armor / Apparel</option>
                            </select>
                        </div>
                         <div className="md:col-span-2">
                            <label className="block text-xs uppercase text-gold-500 font-bold mb-2">Image URL</label>
                            <div className="flex gap-2">
                                <div className="flex-grow">
                                    <input 
                                        type="url"
                                        className="w-full bg-dark-800 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                                        value={formData.image}
                                        onChange={e => setFormData({...formData, image: e.target.value})}
                                        placeholder="https://..."
                                    />
                                </div>
                                {formData.image && (
                                    <div className="w-12 h-12 border border-zinc-700 bg-dark-800 flex items-center justify-center overflow-hidden">
                                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-zinc-800 flex justify-end gap-4">
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">{editingProduct ? 'Update' : 'Create'}</Button>
                    </div>
                </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProducts;