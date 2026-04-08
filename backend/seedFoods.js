const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./models/foodModel');

dotenv.config();

const foods = [
  // Burgers
  {
    name: 'Classic Beef Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
    description: 'Juicy beef patty with fresh lettuce, tomatoes, and our secret sauce.',
    category: 'Burgers',
    price: 249,
    rating: 4.5,
  },
  {
    name: 'Double Cheese Burger',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1000',
    description: 'Double beef patty, double cheddar, caramelized onions, and pickles.',
    category: 'Burgers',
    price: 349,
    rating: 4.8,
  },
  {
    name: 'Crispy Chicken Burger',
    image: 'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?auto=format&fit=crop&q=80&w=1000',
    description: 'Golden fried chicken breast with spicy mayo and slaw.',
    category: 'Burgers',
    price: 299,
    rating: 4.2,
  },

  // Pizza
  {
    name: 'Margherita Pizza',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=1000',
    description: 'Fresh mozzarella, basil, and tomato sauce on a thin crust.',
    category: 'Pizza',
    price: 399,
    rating: 4.6,
  },
  {
    name: 'Pepperoni Feast',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=1000',
    description: 'Loaded with spicy pepperoni and extra mozzarella cheese.',
    category: 'Pizza',
    price: 549,
    rating: 4.9,
  },
  {
    name: 'Veggie Supreme',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000',
    description: 'Bell peppers, olives, mushrooms, and onions with garden herbs.',
    category: 'Pizza',
    price: 449,
    rating: 4.4,
  },

  // Biryani & Spicy Food (NEW)
  {
    name: 'Hyderabadi Chicken Biryani',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1000&auto=format&fit=crop',
    description: 'World-famous spicy basmati rice cooked with tender chicken and aromatic spices.',
    category: 'Biryani',
    price: 329,
    rating: 4.9,
  },
  {
    name: 'Lucknowi Mutton Biryani',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1000&auto=format&fit=crop',
    description: 'Fragrant Awadhi style biryani with succulent mutton pieces and mild spices.',
    category: 'Biryani',
    price: 449,
    rating: 4.7,
  },
  {
    name: 'Paneer Tikka Masala',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=1000&auto=format&fit=crop',
    description: 'Grilled paneer cubes in a rich, spicy tomato-based gravy.',
    category: 'Main Course',
    price: 279,
    rating: 4.6,
  },
  {
    name: 'Butter Chicken (Spicy)',
    image: 'https://images.unsplash.com/photo-1603894527134-11efdec071a2?q=80&w=1000&auto=format&fit=crop',
    description: 'Tender chicken in a creamy, spicy tomato sauce with a hint of butter.',
    category: 'Main Course',
    price: 349,
    rating: 4.8,
  },
  {
    name: 'Spicy Chicken Wings',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=1000',
    description: 'Crispy fried wings tossed in our signature hot and spicy buffalo sauce.',
    category: 'Starters',
    price: 219,
    rating: 4.5,
  },

  // Sushi
  {
    name: 'Sushi Platter',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=1000',
    description: 'Assorted fresh sushi and rolls with ginger and wasabi.',
    category: 'Sushi',
    price: 899,
    rating: 4.7,
  },
  {
    name: 'Salmon Nigiri',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=1000',
    description: 'Fresh salmon slices over seasoned vinegared rice.',
    category: 'Sushi',
    price: 649,
    rating: 4.5,
  },

  // Noodles/Ramen
  {
    name: 'Spicy Tonkotsu Ramen',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=1000',
    description: 'Authentic Japanese ramen with spicy pork broth and tender chashu.',
    category: 'Noodles',
    price: 499,
    rating: 4.8,
  },
  {
    name: 'Pad Thai',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000',
    description: 'Traditional Thai rice noodles with shrimp, tofu, and peanuts.',
    category: 'Noodles',
    price: 399,
    rating: 4.3,
  },

  // Desserts
  {
    name: 'Chocolate Lava Cake',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=1000',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    category: 'Desserts',
    price: 199,
    rating: 4.9,
  },
  {
    name: 'New York Cheesecake',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=1000',
    description: 'Classic creamy cheesecake with a graham cracker crust and berry sauce.',
    category: 'Desserts',
    price: 249,
    rating: 4.6,
  },
  {
    name: 'Gulab Jamun (2 Pcs)',
    image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=1000',
    description: 'Soft milk-based dumplings soaked in sugar syrup with cardamom.',
    category: 'Desserts',
    price: 89,
    rating: 4.8,
  },

  // Beverages (Cold Drinks)
  {
    name: 'Iced Caramel Macchiato',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=1000',
    description: 'Espresso with cold milk, vanilla syrup, and caramel drizzle over ice.',
    category: 'Beverages',
    price: 189,
    rating: 4.4,
  },
  {
    name: 'Fresh Mango Smoothie',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=1000',
    description: 'Refreshing blend of fresh mangoes, yogurt, and a touch of honey.',
    category: 'Beverages',
    price: 149,
    rating: 4.7,
  },
  {
    name: 'Masala Lassi',
    image: 'https://images.unsplash.com/photo-1571006682889-7f8f5f71d0ad?q=80&w=1000&auto=format&fit=crop',
    description: 'Traditional Punjabi salted yogurt drink with roasted cumin and mint.',
    category: 'Beverages',
    price: 99,
    rating: 4.6,
  },
  {
    name: 'Virgin Mint Mojito',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=1000',
    description: 'Refreshing cold drink with lime, fresh mint leaves, and sparkling soda.',
    category: 'Beverages',
    price: 129,
    rating: 4.5,
  },
  {
    name: 'Cold Coffee with Ice Cream',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1000',
    description: 'Rich blended coffee served with a scoop of vanilla ice cream.',
    category: 'Beverages',
    price: 159,
    rating: 4.7,
  },
  {
    name: 'Thums Up (750ml)',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1000',
    description: 'Strong carbonated cold drink - the perfect match for spicy Biryani.',
    category: 'Beverages',
    price: 60,
    rating: 4.8,
  }
];

const seedFoods = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    await Food.deleteMany();
    await Food.insertMany(foods);

    console.log(`${foods.length} food items seeded successfully with stable image URLs (₹)`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedFoods();
