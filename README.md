# 🍔 SmartMeal – MERN Stack Food Website

SmartMeal is a full-stack food ordering web application built using the MERN stack. It provides a seamless experience for users to browse, search, and order food, while offering a robust dashboard for administrators to manage inventory and orders.

## 🚀 Features

### 👤 User Features
- **Registration & Login**: Secure authentication using JWT and bcryptjs.
- **Browse Food**: Explore a wide variety of dishes with categories.
- **Search & Filter**: Find your favorite meals by name or category.
- **Cart Management**: Add items to cart, update quantities, and remove items.
- **Order Placement**: Simple checkout process with order confirmation.
- **Order History**: Track and view all previous orders and their statuses.

### 🛠️ Admin Features
- **Admin Dashboard**: Overview of total revenue, orders, and inventory stats.
- **Food Management**: Full CRUD (Create, Read, Update, Delete) for food items.
- **Order Management**: View all customer orders and update status (e.g., Pending → Delivered).
- **Secure Access**: Admin-only routes protected by middleware.

## 🛠️ Technologies Used

### Frontend
- **React.js**: A JavaScript library for building user interfaces.
- **Vite**: Next-generation frontend tooling for fast development.
- **Tailwind CSS (v4)**: A utility-first CSS framework for rapid UI styling.
- **Lucide React**: A collection of beautiful and consistent icons.
- **Axios**: A promise-based HTTP client for making API requests.
- **React Router DOM**: Standard routing library for React applications.
- **Context API**: React's built-in state management for global data.

### Backend
- **Node.js**: A JavaScript runtime built on Chrome's V8 engine.
- **Express.js**: A minimal and flexible Node.js web application framework.
- **MongoDB**: A NoSQL, document-oriented database.
- **Mongoose**: An elegant MongoDB object modeling for Node.js.
- **JSON Web Token (JWT)**: A compact, URL-safe means of representing claims to be transferred between two parties.
- **Bcryptjs**: A library to help you hash passwords.
- **Dotenv**: A zero-dependency module that loads environment variables from a `.env` file.

## 📁 Folder Structure

```text
smartmeal/
│
├── backend/
│   ├── config/       # Database connection
│   ├── controllers/  # Route logic
│   ├── middleware/   # Auth and Admin protection
│   ├── models/       # Mongoose schemas (User, Food, Order)
│   ├── routes/       # API endpoints
│   ├── utils/        # Token generation
│   └── server.js     # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI elements
│   │   ├── context/     # Auth and Cart state
│   │   ├── pages/       # Application views
│   │   ├── services/    # API configuration
│   │   └── App.jsx      # Main application and routing
│   └── tailwind.config.js
```

## ⚙️ Installation & Setup

### 1. Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` folder:
   ```env
   MONGO_URI=mongodb://localhost:27017/smartmeal
   # Or use MongoDB Atlas: MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/smartmeal
   JWT_SECRET=your_secret_key_here
   PORT=5000
   ```
4. Seed the database (Optional but recommended for testing):
   ```bash
   node seedAdmin.js
   node seedFoods.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### 4. Running the Project
You can now run both the frontend and backend concurrently from the root directory:
1. Install root dependencies:
   ```bash
   npm install
   ```
2. Start both servers:
   ```bash
   npm run dev
   ```

## 📚 Git Setup

1. Initialize Git repository:
   ```bash
   git init
   ```
2. Create `.gitignore` file (already included in the project)
3. Add and commit files:
   ```bash
   git add .
   git commit -m "Initial commit"
   ```
4. (Optional) Push to GitHub/GitLab:
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin master
   ```

## 🚀 Deployment

### Backend Deployment (e.g., Vercel, Heroku)
1. Set environment variables in your deployment platform
2. Build and deploy the backend

### Frontend Deployment (e.g., Vercel, Netlify)
1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder

## 🔐 Default Admin Credentials
For testing purposes, you can use the following admin account:
- **Email**: `admin@example.com`
- **Password**: `admin123`

## 🎯 UI Requirements
- **Modern UI**: Clean and professional look using Tailwind CSS.
- **Responsive**: Mobile-first design that works on all screen sizes.
- **Animations**: Smooth transitions and hover effects for a premium feel.
- **Feedback**: Loading states and error messages for a better user experience.

## 📜 License
This project is licensed under the ISC License.
