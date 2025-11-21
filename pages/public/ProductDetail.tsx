import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingCart, ChevronLeft, Star, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { Button } from '../../components/ui/Button';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      setLoading(true);
      window.scrollTo(0, 0);
      
      const data = await api.products.get(id);
      setProduct(data);

      if (data) {
        // Fetch related products based on category
        const allRelated = await api.products.list('', data.categoryId);
        // Filter out current product and take first 3
        const filtered = allRelated.filter(p => p.id !== data.id).slice(0, 3);
        setRelatedProducts(filtered);
      }

      setLoading(false);
    };
    loadProduct();
  }, [id]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  if (loading) {
    return <div className="h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl text-white mb-4">Product not found</h2>
        <Button onClick={() => navigate('/shop')}>Return to Armory</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-8 pl-0 hover:bg-transparent hover:text-gold-500">
        <ChevronLeft className="w-4 h-4 mr-2" /> Back
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-dark-800 border border-zinc-800 p-2"
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-auto object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-gold-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? 'fill-current' : 'text-zinc-700'}`} />
              ))}
            </div>
            <span className="text-zinc-500 text-sm">({product.stock} in stock)</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">{product.title}</h1>
          <p className="text-2xl text-gold-500 font-bold mb-8 border-b border-zinc-800 pb-8 inline-block">
            {formatCurrency(product.price)}
          </p>

          <div className="prose prose-invert mb-8 text-zinc-400">
            <p>{product.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs uppercase tracking-wider border border-zinc-700">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-green-500">
              <CheckCircle className="w-4 h-4" />
              <span>Ready to Ship</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Authentic</span>
            </div>
          </div>

          <div className="flex gap-4">
            <Button onClick={() => addToCart(product)} className="flex-grow md:flex-grow-0">
              Add to Cart <ShoppingCart className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-zinc-800 pt-12">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-8">Related Equipment</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group bg-dark-800 border border-zinc-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-zinc-900">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h3 className="font-serif text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-zinc-500 text-xs line-clamp-2">{item.description}</p>
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-gold-500 font-bold text-sm">{formatCurrency(item.price)}</span>
                    <div className="flex gap-2">
                       <Link to={`/product/${item.id}`}>
                          <Button variant="outline" className="px-3 py-2 text-xs">Details</Button>
                       </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;