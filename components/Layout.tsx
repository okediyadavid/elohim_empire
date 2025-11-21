import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, ShoppingCart, Menu, X, User, LogOut, LayoutDashboard, Package, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';

export const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  const { itemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Armory' },
    { path: '/about', label: 'About' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-dark-900 text-zinc-100 font-sans selection:bg-gold-500 selection:text-black">
      <header className="fixed top-0 w-full z-50 bg-dark-900/90 backdrop-blur-md border-b border-zinc-800">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-gold-500 transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-gold-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight text-white">
              ELOHIM <span className="text-gold-500">EMPIRE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`text-sm font-bold uppercase tracking-widest hover:text-gold-500 transition-colors ${
                  location.pathname === item.path ? 'text-gold-500' : 'text-zinc-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 text-zinc-300 group-hover:text-gold-500 transition-colors" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-zinc-100" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-zinc-800 bg-dark-900 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navItems.map((item) => (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-gold-500"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link 
                  to="/cart" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-gold-500"
                >
                  Cart ({itemCount})
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow pt-20">
        {children}
      </main>

      <footer className="bg-dark-800 border-t border-zinc-800 py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h4 className="font-serif font-bold text-xl mb-2">ELOHIM EMPIRE</h4>
              <p className="text-zinc-500 text-sm max-w-md">
                Premier provider of self-defense solutions. Empowering you with security and confidence.
              </p>
            </div>
            <div className="text-zinc-500 text-sm">
              &copy; {new Date().getFullYear()} Elohim Empire. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { path: '/admin/products', icon: Package, label: 'Products' },
    { path: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  ];

  return (
    <div className="min-h-screen flex bg-dark-900 text-zinc-100">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-800 border-r border-zinc-800 fixed h-full hidden md:flex flex-col z-20">
        <div className="p-6 border-b border-zinc-800">
          <span className="font-serif font-bold text-xl text-gold-500">EMPIRE ADMIN</span>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                location.pathname === item.path 
                  ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20' 
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <User className="w-5 h-5 text-zinc-500" />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-zinc-200">{user?.name}</span>
              <span className="text-xs text-zinc-500">Administrator</span>
            </div>
          </div>
          <Button variant="secondary" className="w-full text-xs" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-grow md:ml-64 p-6 md:p-12">
        {children}
      </main>
    </div>
  );
};