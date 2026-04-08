import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-orange-600">SmartMeal</Link>
      <div className="flex items-center space-x-6">
        <Link to="/" className="text-gray-600 hover:text-orange-600 transition-colors">Home</Link>
        <Link to="/cart" className="relative text-gray-600 hover:text-orange-600 transition-colors">
          <ShoppingCart size={24} />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.reduce((acc, item) => acc + item.qty, 0)}
            </span>
          )}
        </Link>
        {user ? (
          <div className="flex items-center space-x-4">
            {user.isAdmin && (
              <Link to="/admin" className="text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-1">
                <LayoutDashboard size={20} />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
            <Link to="/orders" className="text-gray-600 hover:text-orange-600 transition-colors flex items-center gap-1">
              <User size={20} />
              <span className="hidden sm:inline">{user.name}</span>
            </Link>
            <button onClick={handleLogout} className="text-gray-600 hover:text-red-600 transition-colors flex items-center gap-1">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Login</Link>
            <Link to="/register" className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium">Sign Up</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
