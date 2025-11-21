import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { PublicLayout, AdminLayout } from './components/Layout';

// Public Pages
import Home from './pages/public/Home';
import Shop from './pages/public/Shop';
import ProductDetail from './pages/public/ProductDetail';
import Checkout from './pages/public/Checkout';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';

// Cart Page Component (Inline for simplicity)
import { useCart } from './context/CartContext';
import { Button } from './components/ui/Button';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items, removeFromCart, total, clearCart } = useCart();

  if (items.length === 0) {
      return (
          <div className="container mx-auto px-6 py-24 text-center">
              <h2 className="text-3xl font-serif text-white mb-6">Cart Empty</h2>
              <p className="text-zinc-500 mb-8">Your equipment manifest is currently empty.</p>
              <Link to="/shop"><Button>Browse Armory</Button></Link>
          </div>
      );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="font-serif text-3xl text-white mb-8">Equipment Manifest</h1>
      <div className="bg-dark-800 border border-zinc-800">
          {items.map((item) => (
              <div key={item.product.id} className="p-6 border-b border-zinc-800 flex flex-col md:flex-row items-center gap-6">
                  <img src={item.product.image} alt={item.product.title} className="w-24 h-24 object-cover bg-zinc-900" />
                  <div className="flex-grow text-center md:text-left">
                      <h3 className="text-lg font-bold text-white">{item.product.title}</h3>
                      <p className="text-zinc-500 text-sm">{new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(item.product.price)}</p>
                  </div>
                  <div className="flex items-center gap-6">
                      <span className="text-zinc-300 font-mono">x{item.quantity}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 text-sm hover:text-red-400 uppercase font-bold">Remove</button>
                  </div>
              </div>
          ))}
          <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
              <Button variant="ghost" onClick={clearCart}>Clear Manifest</Button>
              <div className="text-right">
                  <p className="text-zinc-400 text-sm mb-1">Total Estimation</p>
                  <p className="text-2xl font-bold text-gold-500 mb-4">{new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(total)}</p>
                  <Link to="/checkout">
                      <Button className="w-full md:w-auto px-8">Proceed to Secure Checkout</Button>
                  </Link>
              </div>
          </div>
      </div>
    </div>
  );
};

// Simple Admin Login Component
const Login = () => {
    const { login } = useAuth();
    const [email, setEmail] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await login(email, 'password'); // Mock login
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4">
            <div className="bg-dark-800 p-8 border border-zinc-800 w-full max-w-md">
                <h1 className="text-2xl font-serif font-bold text-white mb-6 text-center">Admin Access</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-2">Command ID (Email)</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-dark-900 border border-zinc-700 p-3 text-white focus:border-gold-500 outline-none"
                            placeholder="admin@elohim.com"
                        />
                    </div>
                    <Button type="submit" isLoading={loading} className="w-full">Authenticate</Button>
                    <p className="text-xs text-zinc-600 text-center mt-4">Use 'admin@...' to simulate admin access</p>
                </form>
            </div>
        </div>
    );
};

// Route Guards
const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    const { user, isAdmin } = useAuth();
    if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;
    return children;
};

const AppContent = () => {
    const { user, isAdmin } = useAuth();

    return (
        <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={user && isAdmin ? <Navigate to="/admin/dashboard" /> : <Login />} />
            <Route path="/admin/*" element={
                <ProtectedRoute>
                    <AdminLayout>
                        <Routes>
                            <Route path="dashboard" element={<AdminDashboard />} />
                            <Route path="products" element={<AdminProducts />} />
                            <Route path="orders" element={<AdminOrders />} />
                        </Routes>
                    </AdminLayout>
                </ProtectedRoute>
            } />

            {/* Public Routes */}
            <Route path="/*" element={
                <PublicLayout>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/shop" element={<Shop />} />
                        <Route path="/product/:id" element={<ProductDetail />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/about" element={<div className="container mx-auto px-6 py-12 text-white">About Page Placeholder</div>} />
                    </Routes>
                </PublicLayout>
            } />
        </Routes>
    );
};

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
           <AppContent />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;