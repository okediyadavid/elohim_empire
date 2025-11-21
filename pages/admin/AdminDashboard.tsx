import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { DashboardStats } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    api.analytics.getDashboard().then(setStats);
  }, []);

  if (!stats) return <div className="p-12 text-center text-zinc-500">Loading tactical data...</div>;

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-dark-800 border border-zinc-800 p-6 flex items-center justify-between">
      <div>
        <p className="text-zinc-500 text-sm uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-full bg-${color}-500/10 text-${color}-500`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-white mb-8">Command Center</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
            title="Total Revenue" 
            value={new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(stats.totalSales)} 
            icon={DollarSign}
            color="gold"
        />
        <StatCard title="Active Orders" value={stats.totalOrders} icon={ShoppingBag} color="blue" />
        <StatCard title="Inventory Items" value={stats.totalProducts} icon={Package} color="green" />
        <StatCard title="Growth" value="+12.5%" icon={TrendingUp} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-dark-800 border border-zinc-800 p-6">
          <h3 className="text-lg font-bold text-white mb-6">Revenue Analytics</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.salesData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EAB308" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EAB308" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#121212', border: '1px solid #333' }}
                    itemStyle={{ color: '#EAB308' }}
                />
                <Area type="monotone" dataKey="value" stroke="#EAB308" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-dark-800 border border-zinc-800 p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Deployment Orders</h3>
          <div className="space-y-4">
            {stats.recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between border-b border-zinc-800 pb-4 last:border-0">
                <div>
                  <p className="text-white font-medium text-sm">{order.customer.name}</p>
                  <p className="text-xs text-zinc-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-gold-500 font-medium text-sm">
                      {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(order.total)}
                  </p>
                  <span className={`text-[10px] px-2 py-1 rounded-full uppercase ${
                      order.status === 'DELIVERED' ? 'bg-green-900/30 text-green-500' : 
                      order.status === 'PENDING' ? 'bg-yellow-900/30 text-yellow-500' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                      {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;