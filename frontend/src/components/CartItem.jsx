import React, { useContext } from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateCartItemQty } = useContext(CartContext);

  const handleQtyChange = (newQty) => {
    if (newQty < 1) return;
    updateCartItemQty(item.food, newQty);
  };

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-none group">
      <div className="relative h-24 w-24 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h4 className="text-lg font-bold text-gray-800 line-clamp-1">{item.name}</h4>
          <span className="text-lg font-black text-orange-600">₹{item.price * item.qty}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-1">
            <button
              onClick={() => handleQtyChange(item.qty - 1)}
              className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-orange-600 transition-all active:scale-90"
            >
              <Minus size={14} strokeWidth={3} />
            </button>
            <span className="w-8 text-center font-bold text-gray-800 text-sm">{item.qty}</span>
            <button
              onClick={() => handleQtyChange(item.qty + 1)}
              className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-gray-500 hover:text-orange-600 transition-all active:scale-90"
            >
              <Plus size={14} strokeWidth={3} />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(item.food)}
            className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all active:scale-90"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
