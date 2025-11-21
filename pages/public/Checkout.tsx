import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { Button } from '../../components/ui/Button';
import { api } from '../../services/api';

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: ''
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: items.map(i => ({
            productId: i.product.id,
            productName: i.product.title,
            price: i.product.price,
            quantity: i.quantity
        })),
        customer: {
            name: formData.name,
            email: formData.email,
            address: formData.address,
            city: formData.city
        }
      };

      const order = await api.orders.create(orderData);
      setOrderId(order.id);
      clearCart();
      setStep('success');
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="container mx-auto px-6 py-24 flex flex-col items-center text-center">
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-dark-800 p-12 border border-gold-500/30 max-w-lg w-full"
        >
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h2 className="font-serif text-3xl text-white mb-4">Order Confirmed</h2>
            <p className="text-zinc-400 mb-2">Thank you for your purchase, {formData.name}.</p>
            <p className="text-zinc-500 text-sm mb-8">Order ID: <span className="text-gold-500 font-mono">{orderId}</span></p>
            <p className="text-zinc-400 mb-8 text-sm">We have sent a confirmation to {formData.email}. Your gear is being prepared for deployment.</p>
            <Button onClick={() => navigate('/shop')}>Return to Base</Button>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
      return (
          <div className="container mx-auto px-6 py-24 text-center">
              <h2 className="text-2xl text-white mb-4">Cart Empty</h2>
              <Button onClick={() => navigate('/shop')}>Go to Shop</Button>
          </div>
      )
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="font-serif text-3xl text-white mb-8">Secure Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-dark-800 p-6 border border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="bg-gold-500 text-black w-6 h-6 rounded-full text-xs flex items-center justify-center">1</span>
                    Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-2">Full Name</label>
                        <input required className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-2">Email</label>
                        <input required type="email" className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-2">Phone</label>
                        <input required type="tel" className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                            value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                    </div>
                </div>
            </div>

            <div className="bg-dark-800 p-6 border border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="bg-gold-500 text-black w-6 h-6 rounded-full text-xs flex items-center justify-center">2</span>
                    Delivery Details
                </h3>
                <div className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-2">Address</label>
                        <input required className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                            value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs uppercase text-zinc-500 mb-2">City</label>
                            <input required className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                                value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-xs uppercase text-zinc-500 mb-2">State</label>
                            <input required className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none transition-colors" 
                                value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
                        </div>
                    </div>
                </div>
            </div>
            
            <Button type="submit" isLoading={loading} className="w-full py-4 text-lg">
                Confirm & Pay {formatCurrency(total)}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-zinc-900 p-6 h-fit border border-zinc-800">
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider border-b border-zinc-800 pb-4">Order Manifest</h3>
            <div className="space-y-4 mb-6">
                {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-start">
                        <div className="flex gap-3">
                             <div className="w-12 h-12 bg-dark-800 flex-shrink-0">
                                 <img src={item.product.image} className="w-full h-full object-cover" alt="" />
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-white">{item.product.title}</p>
                                 <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                             </div>
                        </div>
                        <span className="text-sm text-gold-500 font-medium">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                ))}
            </div>
            <div className="border-t border-zinc-800 pt-4 space-y-2">
                <div className="flex justify-between text-zinc-400 text-sm">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-zinc-400 text-sm">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-2">
                    <span>Total</span>
                    <span className="text-gold-500">{formatCurrency(total)}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;