import React, { useContext } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(food, 1);
  };

  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-105 group relative flex flex-col h-full border border-gray-100 hover:border-orange-200">
      <div className="relative overflow-hidden h-52">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={handleImageError}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
          <Star className="text-yellow-400 fill-current" size={14} />
          <span className="text-xs font-bold text-gray-700">{food.rating || '0.0'}</span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-md">
            {food.category}
          </span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 line-clamp-1 group-hover:text-orange-600 transition-colors">
            {food.name}
          </h3>
          <span className="text-xl font-black text-orange-600">₹{food.price}</span>
        </div>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
          {food.description}
        </p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 transition-all duration-300 shadow-lg active:scale-95 group/btn"
        >
          <ShoppingCart size={18} className="transition-transform group-hover/btn:-translate-y-0.5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
