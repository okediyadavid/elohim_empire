import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Order } from '../../types';
import { Eye, Truck, Check, XCircle, Clock, Package } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    const data = await api.orders.list();
    setOrders(data);
    setLoading(false);
  };

  const handleStatusChange = async (id: string, status: Order['status']) => {
    await api.orders.updateStatus(id, status);
    await loadOrders();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
        case 'DELIVERED': return 'bg-green-900/30 text-green-500 border-green-900';
        case 'SHIPPED': return 'bg-blue-900/30 text-blue-500 border-blue-900';
        case 'PAID': return 'bg-gold-500/20 text-gold-500 border-gold-500/30';
        case 'PENDING': return 'bg-zinc-800 text-zinc-400 border-zinc-700';
        case 'CANCELLED': return 'bg-red-900/30 text-red-500 border-red-900';
        default: return 'bg-zinc-800 text-white';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-grow">
        <h1 className="text-3xl font-serif font-bold text-white mb-2">Mission Logistics</h1>
        <p className="text-zinc-500 text-sm mb-8">Track and manage customer deployments.</p>

        {loading ? (
          <div className="text-zinc-500">Retrieving order manifest...</div>
        ) : (
          <div className="bg-dark-800 border border-zinc-800 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-900/50 text-gold-500 border-b border-zinc-800 uppercase text-xs font-bold">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Date</th>
                            <th className="p-4 text-right">Total</th>
                            <th className="p-4 text-center">Status</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800 text-zinc-300">
                        {orders.map((order) => (
                            <tr 
                                key={order.id} 
                                className={`hover:bg-zinc-800/50 cursor-pointer transition-colors ${selectedOrder?.id === order.id ? 'bg-zinc-800' : ''}`}
                                onClick={() => setSelectedOrder(order)}
                            >
                                <td className="p-4 font-mono text-gold-500/80">{order.id}</td>
                                <td className="p-4">
                                    <div className="font-bold text-white">{order.customer.name}</div>
                                    <div className="text-xs text-zinc-500">{order.customer.email}</div>
                                </td>
                                <td className="p-4 text-xs text-zinc-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="p-4 text-right font-mono">
                                    {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(order.total)}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold border ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 text-center">
                                    <Eye className="w-4 h-4 text-zinc-500 hover:text-gold-500" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Panel */}
      <div className={`lg:w-1/3 bg-dark-800 border border-zinc-800 p-6 h-fit sticky top-6 transition-all duration-300 ${selectedOrder ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-4 lg:opacity-100 lg:translate-x-0'}`}>
        {selectedOrder ? (
            <>
                <div className="flex justify-between items-start mb-6 border-b border-zinc-800 pb-6">
                    <div>
                        <h3 className="font-serif text-xl font-bold text-white">Order Details</h3>
                        <p className="font-mono text-gold-500 text-sm">{selectedOrder.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-bold border ${getStatusColor(selectedOrder.status)}`}>
                        {selectedOrder.status}
                    </span>
                </div>

                <div className="space-y-6 mb-8">
                    <div>
                        <h4 className="text-xs uppercase text-zinc-500 font-bold mb-2">Shipping Destination</h4>
                        <p className="text-white">{selectedOrder.customer.address}</p>
                        <p className="text-zinc-400">{selectedOrder.customer.city}</p>
                    </div>
                    <div>
                        <h4 className="text-xs uppercase text-zinc-500 font-bold mb-2">Items Manifest</h4>
                        <div className="space-y-2">
                            {selectedOrder.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                    <span className="text-zinc-300">{item.productName} <span className="text-zinc-600">x{item.quantity}</span></span>
                                    <span className="text-zinc-400">{new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-zinc-800 mt-3 pt-3 flex justify-between font-bold text-white">
                            <span>Total</span>
                            <span className="text-gold-500">{new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(selectedOrder.total)}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <Button 
                        variant="outline" 
                        disabled={selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED'}
                        onClick={() => handleStatusChange(selectedOrder.id, 'SHIPPED')}
                        className="text-xs"
                    >
                        <Truck className="w-3 h-3 mr-1" /> Mark Shipped
                    </Button>
                    <Button 
                         disabled={selectedOrder.status === 'DELIVERED'}
                         onClick={() => handleStatusChange(selectedOrder.id, 'DELIVERED')}
                         className="text-xs"
                    >
                        <Check className="w-3 h-3 mr-1" /> Mark Delivered
                    </Button>
                </div>
            </>
        ) : (
            <div className="text-center py-12 text-zinc-500">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Select an order from the manifest to view details.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;