import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import CartItem from '../components/CartItem';
import api from '../services/api';
import { ShoppingBag, ArrowRight, ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';

const Cart = () => {
  const { cartItems, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      const orderData = {
        orderItems: cartItems,
        totalPrice,
      };
      await api.post('/orders', orderData);
      clearCart();
      navigate('/orders');
    } catch (error) {
      console.error('Error placing order', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 bg-gray-50/50">
        <div className="relative mb-10 group">
          <div className="absolute -inset-4 bg-orange-100 rounded-full blur-2xl group-hover:bg-orange-200 transition-colors duration-500"></div>
          <div className="relative bg-white p-10 rounded-full shadow-2xl">
            <ShoppingBag size={80} className="text-orange-500 animate-bounce" />
          </div>
        </div>
        <h2 className="text-4xl font-black text-gray-800 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 text-xl font-medium mb-10 text-center max-w-md">
          Looks like you haven't added anything to your cart yet. Let's find something delicious!
        </p>
        <Link
          to="/"
          className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200 transition-all active:scale-95 group"
        >
          <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-gray-800 mb-12 flex items-center gap-4">
          <ShoppingBag size={40} className="text-orange-600" />
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-white">
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <CartItem key={item.food} item={item} />
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <Link to="/" className="text-orange-600 font-black flex items-center gap-2 hover:gap-4 transition-all group">
                  <ArrowLeft size={20} />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-white sticky top-28">
              <h2 className="text-2xl font-black text-gray-800 mb-8 pb-4 border-b border-gray-100">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-800 font-bold">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium pt-4 border-t border-gray-100">
                  <span className="text-xl font-black text-gray-800">Total</span>
                  <span className="text-3xl font-black text-orange-600">₹{totalPrice}</span>
                </div>
              </div>

              <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 mb-8 flex items-center gap-3">
                <ShieldCheck className="text-orange-600 flex-shrink-0" size={24} />
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  Secure checkout with industry-standard encryption. Your order is protected.
                </p>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200 transition-all active:scale-95 disabled:opacity-50 group"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CreditCard size={24} className="group-hover:scale-110 transition-transform" />
                    Place Order
                    <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
