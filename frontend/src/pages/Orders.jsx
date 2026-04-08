import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { AuthContext } from '../context/AuthContext';
import { Package, Timer, MapPin, CheckCircle2, Clock, Truck, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 bg-gray-50/50">
        <div className="relative mb-10 group">
          <div className="absolute -inset-4 bg-orange-100 rounded-full blur-2xl group-hover:bg-orange-200 transition-colors duration-500"></div>
          <div className="relative bg-white p-10 rounded-full shadow-2xl">
            <Package size={80} className="text-orange-500 animate-bounce" />
          </div>
        </div>
        <h2 className="text-4xl font-black text-gray-800 mb-4 text-center">No orders found</h2>
        <p className="text-gray-500 text-xl font-medium mb-10 text-center max-w-md">
          You haven't placed any orders yet. Ready to try something delicious?
        </p>
        <Link
          to="/"
          className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200 transition-all active:scale-95 group"
        >
          <ShoppingBag size={22} className="group-hover:scale-110 transition-transform" />
          Order Now
          <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle2 size={20} className="text-green-500" />;
      case 'Pending': return <Clock size={20} className="text-orange-500" />;
      default: return <Truck size={20} className="text-blue-500" />;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-100';
      case 'Pending': return 'bg-orange-50 text-orange-700 border-orange-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-gray-800 mb-12 flex items-center gap-4">
          <Package size={40} className="text-orange-600" />
          Order History
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* User Profile Card */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-white sticky top-28">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-black text-orange-600 uppercase">{user.name[0]}</span>
                </div>
                <h2 className="text-2xl font-black text-gray-800">{user.name}</h2>
                <p className="text-gray-500 font-medium">{user.email}</p>
              </div>
              <div className="space-y-4 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3 text-gray-600 font-medium">
                  <MapPin size={20} className="text-orange-500" />
                  <span>New York, NY 10001</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 font-medium">
                  <Timer size={20} className="text-orange-500" />
                  <span>Member since 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="lg:col-span-8 space-y-8">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-3xl shadow-xl border border-white overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="bg-gray-50/80 px-8 py-6 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                    <p className="font-bold text-gray-800">#{order._id.slice(-8)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Date</p>
                    <p className="font-bold text-gray-800">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                    <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-black text-sm ${getStatusStyle(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="space-y-6">
                    {order.orderItems.map((item) => (
                      <div key={item._id} className="flex items-center gap-6 group/item">
                        <div className="h-20 w-20 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover/item:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-lg font-black text-gray-800 mb-1">{item.name}</h4>
                          <p className="text-gray-500 font-bold">Qty: {item.qty} × ₹{item.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-orange-600">₹{item.qty * item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100 flex justify-between items-end">
                    <div>
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Payment Method</p>
                      <p className="font-bold text-gray-800 flex items-center gap-2 italic">Cash on Delivery</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                      <p className="text-3xl font-black text-orange-600">₹{order.totalPrice}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
