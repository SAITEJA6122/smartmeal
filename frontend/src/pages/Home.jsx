import React, { useState, useEffect } from 'react';
import api from '../services/api';
import FoodCard from '../components/FoodCard';
import Loader from '../components/Loader';
import { Search, Filter, ChefHat, Timer, MapPin, Star, ArrowUpDown } from 'lucide-react';

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('none'); // none, price-low, price-high, rating
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const { data } = await api.get('/foods');
        setFoods(data);
        setFilteredFoods(data);
      } catch (error) {
        console.error('Error fetching foods', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    let results = [...foods];

    // Filter by category
    if (category !== 'All') {
      results = results.filter((f) => f.category === category);
    }

    // Filter by debounced search term
    if (debouncedSearch) {
      results = results.filter((f) =>
        f.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Filter by rating
    if (minRating > 0) {
      results = results.filter((f) => f.rating >= minRating);
    }

    // Sort results
    if (sortBy === 'price-low') {
      results.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      results.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    }

    setFilteredFoods(results);
  }, [debouncedSearch, category, sortBy, minRating, foods]);

  const categories = ['All', ...new Set(foods.map((f) => f.category))];

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero Section */}
      <div className="relative h-[450px] bg-gray-900 flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-4xl px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Deliciousness <span className="text-orange-500 italic">Delivered</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            From the best kitchens in town to your doorstep. Experience premium quality food at your fingertips.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-2xl">
            <div className="flex-grow flex items-center px-4 gap-3 border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="text-gray-400 flex-shrink-0" size={24} />
              <input
                type="text"
                placeholder="Search your favorite dish..."
                className="w-full py-4 bg-transparent outline-none text-gray-800 font-medium text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center px-4 gap-3 bg-gray-50 rounded-xl">
              <MapPin className="text-orange-500 flex-shrink-0" size={24} />
              <span className="text-gray-700 font-bold whitespace-nowrap">Your Location</span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 pb-20">
        {/* Features Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: <ChefHat className="text-orange-600" />, title: "Best Chefs", desc: "Top rated local kitchens" },
            { icon: <Timer className="text-orange-600" />, title: "30 Min Delivery", desc: "Fastest service in town" },
            { icon: <Star className="text-orange-600" />, title: "4.8 Rating", desc: "Loved by thousands" }
          ].map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-xl flex items-center gap-5 border border-white hover:border-orange-100 transition-all">
              <div className="bg-orange-50 p-4 rounded-xl">{f.icon}</div>
              <div>
                <h4 className="font-black text-gray-800 text-lg">{f.title}</h4>
                <p className="text-gray-500 text-sm font-medium">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters and Sorting Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-xl mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row justify-between gap-8">
            {/* Categories */}
            <div className="flex-grow">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4 ml-1">Categories</h3>
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                      category === cat
                        ? 'bg-orange-600 text-white shadow-lg shadow-orange-100'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-8">
              {/* Rating Filter */}
              <div>
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4 ml-1">Min Rating</h3>
                <div className="flex gap-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1.5 transition-all ${
                        minRating === rating
                          ? 'bg-orange-600 text-white shadow-lg shadow-orange-100'
                          : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {rating === 0 ? 'All' : (
                        <>
                          {rating}+ <Star size={14} className={minRating === rating ? 'fill-current' : ''} />
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sorting */}
              <div>
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4 ml-1">Sort By</h3>
                <div className="relative group/sort">
                  <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl">
                    <button
                      onClick={() => setSortBy('price-low')}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                        sortBy === 'price-low' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500'
                      }`}
                    >
                      Price: Low
                    </button>
                    <button
                      onClick={() => setSortBy('price-high')}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                        sortBy === 'price-high' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500'
                      }`}
                    >
                      Price: High
                    </button>
                    <button
                      onClick={() => setSortBy('rating')}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                        sortBy === 'rating' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500'
                      }`}
                    >
                      Rating
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black text-gray-800">
              {category === 'All' ? 'Popular Dishes' : category}
              <span className="text-gray-300 ml-4 text-xl font-bold">{filteredFoods.length} items</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredFoods.length > 0 ? (
              filteredFoods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="inline-block p-10 rounded-full bg-orange-50 mb-6">
                  <Search className="text-orange-300 w-20 h-20" />
                </div>
                <h3 className="text-3xl font-black text-gray-800 mb-3">No Dishes Found</h3>
                <p className="text-gray-500 text-lg max-w-md mx-auto">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <button 
                  onClick={() => {setSearchTerm(''); setCategory('All'); setMinRating(0); setSortBy('none');}}
                  className="mt-8 text-orange-600 font-black hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
