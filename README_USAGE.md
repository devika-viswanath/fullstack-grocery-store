# 🛒 Grocery Store Application

A full-stack e-commerce grocery store with React frontend and Node.js backend, featuring comprehensive stock management system.

## 🚀 **One Command to Run Everything**

### **Option 1: Using Shell Script (Recommended)**
```bash
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main
./start.sh
```

### **Option 2: Using npm**
```bash
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main
npm start
```

### **Option 3: Manual (if needed)**
```bash
# Terminal 1 - Backend
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main/server
npm run server

# Terminal 2 - Frontend  
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main/client
npm run dev
```

---

## 🌐 **Access URLs**

- **🛍️ Customer Store**: http://localhost:5175
- **👨‍💼 Seller Dashboard**: http://localhost:5175/seller
- **🔧 Backend API**: http://localhost:5000

---

## 🔑 **Login Credentials**

### Seller/Admin Dashboard
- **Email**: `admin@grocery.com`
- **Password**: `password`

---

## ✨ **Features**

### 🛍️ **Customer Features**
- Browse products by category
- Add/remove items from cart
- User registration and login
- Place orders and checkout
- View order history

### 👨‍💼 **Seller Features**
- Complete inventory management
- Real-time stock status toggle (In Stock/Out of Stock)
- Add new products with images
- View and manage orders
- Product analytics

### 🎯 **Stock Management System**
- **Enable Stock**: Products become visible and purchasable
- **Disable Stock**: Products show as "Out of Stock" with disabled cart
- **Real-time Updates**: Changes reflect immediately across customer view
- **Visual Indicators**: Grayed-out images and clear status badges

---

## 🛠️ **Technology Stack**

- **Frontend**: React 19.1.0, Vite 7.1.6, TailwindCSS
- **Backend**: Node.js, Express.js, JWT Authentication
- **Database**: MongoDB with Mongoose
- **File Upload**: Cloudinary integration
- **Payments**: Stripe integration ready

---

## 📦 **Installation & Setup**

### **First Time Setup**
```bash
cd /home/deviva/Pictures/OnlineGrocery/grocery-store-main
npm run install-all
```

### **Database Setup**
Ensure MongoDB is running on `localhost:27017`

### **Environment Variables**
- Backend: MongoDB connection configured
- Frontend: `VITE_BACKEND_URL=http://localhost:5000`

---

## 🎯 **Quick Test**

1. **Start the application**:
   ```bash
   ./start.sh
   ```

2. **Test stock management**:
   - Open customer store: http://localhost:5175
   - Open seller dashboard: http://localhost:5175/seller
   - Login with seller credentials
   - Go to "All Products" and toggle any product's stock
   - Check customer view to see immediate changes

---

## 🎊 **Ready to Use!**

The application comes pre-loaded with 20 sample products across categories:
- 🍎 Fresh Fruits
- 🥛 Dairy Products  
- 🍞 Bakery Items
- 🥕 Vegetables
- 🌾 Grains & Cereals
- 🥤 Beverages
- 🍜 Instant Food

**Happy Shopping & Managing!** 🎉
