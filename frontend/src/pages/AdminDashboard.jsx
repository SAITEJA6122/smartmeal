import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import { LayoutDashboard, PlusCircle, ShoppingBag, DollarSign, TrendingUp, BarChart3, ChevronRight, Package, Clock, CheckCircle2 } from 'lucide-react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, foodsRes] = await Promise.all([
          api.get('/orders'),
          api.get('/foods'),
        ]);
        setOrders(ordersRes.data);
        setFoods(foodsRes.data);
      } catch (error) {
        console.error('Error fetching admin data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered').length;

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue}`, icon: <DollarSign className="text-green-600" />, bg: 'bg-green-50', border: 'border-green-100' },
    { label: 'Total Orders', value: orders.length, icon: <ShoppingBag className="text-orange-600" />, bg: 'bg-orange-50', border: 'border-orange-100' },
    { label: 'Total Dishes', value: foods.length, icon: <LayoutDashboard className="text-blue-600" />, bg: 'bg-blue-50', border: 'border-blue-100' },
    { label: 'Success Rate', value: `${((deliveredOrders / orders.length || 0) * 100).toFixed(0)}%`, icon: <TrendingUp className="text-purple-600" />, bg: 'bg-purple-50', border: 'border-purple-100' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-800 flex items-center gap-4">
              <BarChart3 size={40} className="text-orange-600" />
              Admin Dashboard
            </h1>
            <p className="text-gray-500 font-medium mt-2">Manage your restaurant operations from here</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <Link
              to="/admin/add-food"
              className="flex-grow md:flex-none bg-orange-600 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-orange-700 transition-all hover:shadow-xl hover:shadow-orange-100 active:scale-95"
            >
              <PlusCircle size={22} />
              Add New Dish
            </Link>
            <Link
              to="/admin/orders"
              className="flex-grow md:flex-none bg-gray-900 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-black transition-all hover:shadow-xl active:scale-95"
            >
              <ShoppingBag size={22} />
              Manage Orders
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className={`bg-white p-8 rounded-3xl shadow-xl border ${stat.border} flex items-center gap-6 hover:scale-105 transition-transform duration-300`}>
              <div className={`${stat.bg} p-5 rounded-2xl`}>{stat.icon}</div>
              <div>
                <p className="text-gray-400 font-black text-xs uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-gray-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Recent Orders */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-xl border border-white overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-black text-gray-800">Recent Orders</h3>
                <Link to="/admin/orders" className="text-orange-600 font-black flex items-center gap-2 hover:gap-4 transition-all group">
                  View All <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Customer</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Amount</th>
                      <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6 font-bold text-gray-800">#{order._id.slice(-8)}</td>
                        <td className="px-8 py-6 font-bold text-gray-800">{order.user?.name || 'Guest'}</td>
                        <td className="px-8 py-6 font-black text-orange-600">₹{order.totalPrice}</td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-black text-xs w-fit ${
                            order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-orange-50 text-orange-700 border-orange-100'
                          }`}>
                            {order.status === 'Delivered' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick Stats Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-white">
              <h3 className="text-2xl font-black text-gray-800 mb-8">Inventory Overview</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-orange-50 rounded-2xl border border-orange-100">
                  <div className="flex items-center gap-4">
                    <Clock className="text-orange-600" />
                    <span className="font-bold text-orange-900">Pending Orders</span>
                  </div>
                  <span className="text-2xl font-black text-orange-600">{pendingOrders}</span>
                </div>
                <div className="flex items-center justify-between p-6 bg-green-50 rounded-2xl border border-green-100">
                  <div className="flex items-center gap-4">
                    <Package className="text-green-600" />
                    <span className="font-bold text-green-900">Items Sold</span>
                  </div>
                  <span className="text-2xl font-black text-green-600">{orders.reduce((acc, o) => acc + o.orderItems.length, 0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
