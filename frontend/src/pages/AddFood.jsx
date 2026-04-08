import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { PlusCircle, Image, Tag, DollarSign, Type, FileText, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const AddFood = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const foodData = { name, price: Number(price), description, image, category };
      await api.post('/foods', foodData);
      navigate('/admin');
    } catch (error) {
      console.error('Error adding food', error);
      alert('Failed to add food. Please check your data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <Link to="/admin" className="text-orange-600 font-black flex items-center gap-2 mb-4 hover:gap-4 transition-all group">
              <ChevronLeft size={20} />
              Back to Dashboard
            </Link>
            <h1 className="text-4xl font-black text-gray-800 flex items-center gap-4">
              <PlusCircle size={40} className="text-orange-600" />
              Add New Dish
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-white">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-wider ml-1">Dish Name</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-orange-500">
                      <Type size={20} />
                    </div>
                    <input
                      type="text"
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none rounded-2xl py-4 pl-12 pr-4 transition-all text-gray-800 font-medium"
                      placeholder="e.g., Spicy Ramen"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-700 uppercase tracking-wider ml-1">Price (₹)</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-orange-500">
                        <DollarSign size={20} />
                      </div>
                      <input
                        type="number"
                        step="1"
                        className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none rounded-2xl py-4 pl-12 pr-4 transition-all text-gray-800 font-medium"
                        placeholder="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-700 uppercase tracking-wider ml-1">Category</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-orange-500">
                        <Tag size={20} />
                      </div>
                      <input
                        type="text"
                        className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none rounded-2xl py-4 pl-12 pr-4 transition-all text-gray-800 font-medium"
                        placeholder="e.g., Noodles"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-wider ml-1">Image URL</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-orange-500">
                      <Image size={20} />
                    </div>
                    <input
                      type="text"
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none rounded-2xl py-4 pl-12 pr-4 transition-all text-gray-800 font-medium"
                      placeholder="https://images.unsplash.com/..."
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-wider ml-1">Description</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-6 text-gray-400 transition-colors group-focus-within:text-orange-500">
                      <FileText size={20} />
                    </div>
                    <textarea
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none rounded-2xl py-4 pl-12 pr-4 transition-all text-gray-800 font-medium min-h-[150px] resize-none"
                      placeholder="Tell us about this delicious dish..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-100 transition-all active:scale-95 disabled:opacity-50 group"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <PlusCircle size={24} className="group-hover:scale-110 transition-transform" />
                      Save Dish
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Preview Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <h2 className="text-2xl font-black text-gray-800 mb-8 ml-2">Live Preview</h2>
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 opacity-80 scale-95 origin-top grayscale-[0.2]">
                <div className="h-48 bg-gray-100 flex items-center justify-center">
                  {image ? (
                    <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Image size={48} className="text-gray-300" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{name || 'Dish Name'}</h3>
                    <span className="text-xl font-black text-orange-600">₹{Number(price) || '0'}</span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-6">{description || 'No description provided yet.'}</p>
                  <div className="bg-gray-100 h-12 rounded-xl"></div>
                </div>
              </div>
              <div className="mt-8 bg-orange-50 p-6 rounded-3xl border border-orange-100 flex items-start gap-4">
                <CheckCircle2 size={24} className="text-orange-600 flex-shrink-0" />
                <p className="text-xs text-orange-800 font-medium leading-relaxed">
                  Tip: Use high-quality images from Unsplash to make your dishes look more appetizing!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;
