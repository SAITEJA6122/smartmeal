import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { ShoppingBag, CheckCircle2, Clock, ChevronLeft, Truck, Package, ArrowRight, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status', error);
      alert('Failed to update status.');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Link to="/admin" className="text-orange-600 font-black flex items-center gap-2 mb-4 hover:gap-4 transition-all group">
            <ChevronLeft size={20} />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black text-gray-800 flex items-center gap-4">
            <ShoppingBag size={40} className="text-orange-600" />
            Manage Orders
          </h1>
          <p className="text-gray-500 font-medium mt-2">Update order statuses and track deliveries</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Orders Table */}
          <div className="lg:col-span-12">
            <div className="bg-white rounded-3xl shadow-xl border border-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Customer</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Items</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Total</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6 font-bold text-gray-800">#{order._id.slice(-8)}</td>
                        <td className="px-8 py-6">
                          <div className="font-bold text-gray-800">{order.user?.name || 'Guest'}</div>
                          <div className="text-xs text-gray-500 font-medium">{order.user?.email || 'N/A'}</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex -space-x-3 overflow-hidden">
                            {order.orderItems.map((item, idx) => (
                              <img
                                key={idx}
                                src={item.image}
                                alt={item.name}
                                className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm hover:z-10 transition-transform hover:scale-125"
                                title={item.name}
                              />
                            ))}
                            {order.orderItems.length > 3 && (
                              <div className="h-10 w-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
                                +{order.orderItems.length - 3}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-8 py-6 font-black text-orange-600">₹{order.totalPrice}</td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-black text-xs w-fit ${
                            order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-orange-50 text-orange-700 border-orange-100'
                          }`}>
                            {order.status === 'Delivered' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                            {order.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            {order.status === 'Pending' && (
                              <button
                                onClick={() => handleStatusUpdate(order._id, 'Delivered')}
                                className="bg-green-600 text-white px-6 py-2 rounded-xl font-black text-sm hover:bg-green-700 transition-all hover:shadow-lg active:scale-95 flex items-center gap-2"
                              >
                                <CheckCircle2 size={16} />
                                Mark Delivered
                              </button>
                            )}
                            <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-xl font-black text-sm hover:bg-gray-200 transition-all active:scale-95">
                              View Details
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageOrders;
