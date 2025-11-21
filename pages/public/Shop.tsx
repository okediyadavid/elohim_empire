import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { api } from '../../services/api';
import { Product } from '../../types';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../context/CartContext';

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await api.products.list(searchTerm, selectedCategory);
      setProducts(data);
      setLoading(false);
    };

    const debounce = setTimeout(loadProducts, 500);
    return () => clearTimeout(debounce);
  }, [searchTerm, selectedCategory]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
      >
        <div>
          <h1 className="font-serif text-4xl font-bold text-white mb-2">THE ARMORY</h1>
          <p className="text-zinc-400">Select your equipment.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search tactical gear..."
              className="bg-dark-800 border border-zinc-800 text-white pl-10 pr-4 py-3 w-full sm:w-64 focus:outline-none focus:border-gold-500 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-gold-500 transition-colors" />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            <button 
              onClick={() => setSelectedCategory(undefined)}
              className={`px-4 py-2 border text-sm font-bold transition-all whitespace-nowrap ${!selectedCategory ? 'bg-gold-500 text-black border-gold-500' : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'}`}
            >
              ALL
            </button>
            <button 
              onClick={() => setSelectedCategory(1)}
              className={`px-4 py-2 border text-sm font-bold transition-all whitespace-nowrap ${selectedCategory === 1 ? 'bg-gold-500 text-black border-gold-500' : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'}`}
            >
              STUN / SPRAY
            </button>
            <button 
              onClick={() => setSelectedCategory(2)}
              className={`px-4 py-2 border text-sm font-bold transition-all whitespace-nowrap ${selectedCategory === 2 ? 'bg-gold-500 text-black border-gold-500' : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'}`}
            >
              TOOLS
            </button>
          </div>
        </div>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-[400px] bg-dark-800 animate-pulse border border-zinc-800" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group bg-dark-800 border border-zinc-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-zinc-900">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                {product.isFeatured && (
                  <span className="absolute top-4 left-4 bg-gold-500 text-black text-xs font-bold px-2 py-1 uppercase tracking-wider">
                    Featured
                  </span>
                )}
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="font-serif text-xl font-bold text-white mb-1">{product.title}</h3>
                  <p className="text-zinc-500 text-sm line-clamp-2">{product.description}</p>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-gold-500 font-bold text-lg">{formatCurrency(product.price)}</span>
                  <div className="flex gap-2">
                     <Link to={`/product/${product.id}`}>
                        <Button variant="outline" className="px-3 py-2 text-xs">Details</Button>
                     </Link>
                     <Button 
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 text-xs"
                      >
                        Add
                     </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {!loading && products.length === 0 && (
        <div className="text-center py-24">
          <Filter className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-zinc-400">No equipment found.</h3>
          <p className="text-zinc-600">Try adjusting your search parameters.</p>
        </div>
      )}
    </div>
  );
};

export default Shop;