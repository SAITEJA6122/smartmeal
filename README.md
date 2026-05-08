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
- **Node.js** v14 or higher
- **npm** or **yarn** package manager
- **MongoDB Atlas** account (or local MongoDB installation)
- **Git** for version control

### 2. Backend Setup

#### Step 1: Navigate to the backend directory
```bash
cd backend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure environment variables
Create a `.env` file in the `backend/` folder with the following variables:

**Option A: Using MongoDB Atlas (Recommended)**
```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-name>.<cluster-id>.mongodb.net/?appName=SmartMeal
JWT_SECRET=your_secret_key_here
PORT=5000
```

**Option B: Using Local MongoDB**
```env
MONGO_URI=mongodb://localhost:27017/smartmeal
JWT_SECRET=your_secret_key_here
PORT=5000
```

⚠️ **Important for MongoDB Atlas**:
- Ensure your IP address is whitelisted in MongoDB Atlas Network Access settings
- Replace `<username>`, `<password>`, and `<cluster-name>` with your credentials
- Special characters in passwords must be URL-encoded (e.g., `@` → `%40`)

#### Step 4: Seed the database (Optional but recommended)
```bash
node seedAdmin.js    # Creates default admin user
node seedFoods.js    # Populates food items
```

#### Step 5: Start the backend server
```bash
npm start            # Production mode
# or
npm run dev          # Development mode with auto-reload
```

The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

#### Step 1: Navigate to the frontend directory
```bash
cd frontend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Configure API endpoint (if needed)
The frontend uses Vite and is configured to connect to the backend at `http://localhost:5000/api` by default.
You can customize this in `src/services/api.js` if needed.

#### Step 4: Start the development server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Running the Project

#### Option A: Run both servers separately
- Terminal 1: `cd backend && npm start`
- Terminal 2: `cd frontend && npm run dev`

#### Option B: Using concurrently from root (if configured)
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

Run `node seedAdmin.js` in the backend directory to create this account.

## 🎯 UI Requirements
- **Modern UI**: Clean and professional look using Tailwind CSS.
- **Responsive**: Mobile-first design that works on all screen sizes.
- **Animations**: Smooth transitions and hover effects for a premium feel.
- **Feedback**: Loading states and error messages for a better user experience.

## � Troubleshooting
### CORS (Cross-Origin Resource Sharing) Issues

#### Error: "CORS policy: The 'Access-Control-Allow-Origin' header has a value"
**Cause**: Frontend running on a different port than expected (e.g., 5174 instead of 5173)

**Solution**:
1. **If frontend is on port 5174**: Restart the backend server
   ```bash
   # Kill all Node processes
   taskkill /f /im node.exe
   
   # Start backend again
   cd backend && npm start
   ```

2. **To use port 5173 specifically**: Kill the process using it first
   ```bash
   # Find and kill process on 5173
   netstat -ano | findstr :5173
   taskkill /PID <PID> /F
   
   # Then start frontend
   cd frontend && npm run dev
   ```

3. **Manually add a new port** to backend CORS configuration:
   - Edit `backend/server.js`
   - Find the `corsOptions` object
   - Add your port to the origins array: `'http://localhost:YOUR_PORT'`
   - Restart backend server

#### Error: "CORS policy: Response to preflight request doesn't pass access control check"
**Cause**: Backend not running or misconfigured CORS settings

**Solution**:
- Ensure backend is running: `cd backend && npm start`
- Check that MongoDB is connected
- Verify backend is on port 5000: `netstat -ano | findstr :5000`
- Check `backend/server.js` has CORS configured correctly
### MongoDB Connection Issues

#### Error: "querySrv ENOTFOUND" or "Could not connect to any servers"
**Causes & Solutions**:
1. **IP Whitelisting (Most Common)**
   - Go to MongoDB Atlas → Network Access
   - Add your IP address or select "Allow Access from Anywhere" (0.0.0.0/0)
   - Wait a few seconds for the change to take effect

2. **Invalid Connection String**
   - Ensure special characters in passwords are URL-encoded
   - Example: `password@123` → `password%40123`
   - Copy the connection string directly from MongoDB Atlas

3. **Database Doesn't Exist**
   - MongoDB Atlas creates databases automatically on first insert
   - No manual database creation needed

### Frontend Connection Issues

#### Error: "net::ERR_CONNECTION_REFUSED"
- Ensure backend is running: `npm start` in the backend folder
- Check that backend is on port 5000
- Verify `VITE_API_URL` environment variable if custom port is used

#### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual ID)
taskkill /PID <PID> /F
```

### Vite Development Server Issues

#### Port 5173 Already in Use
```bash
# Vite will automatically try the next available port
# Or manually specify a port:
npm run dev -- --port 3000
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Food Endpoints
- `GET /api/foods` - Get all food items
- `GET /api/foods/:id` - Get food by ID
- `POST /api/foods` - Create food (Admin only)
- `PUT /api/foods/:id` - Update food (Admin only)
- `DELETE /api/foods/:id` - Delete food (Admin only)

### Order Endpoints
- `POST /api/orders` - Create an order (Authenticated users)
- `GET /api/orders/myorders` - Get user's orders (Authenticated users)
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id` - Update order status (Admin only)

## 🤝 Contributing
Feel free to submit issues and enhancement requests!

## �📜 License
This project is licensed under the ISC License.
