# 🛒 Online Grocery Store - Complete E-commerce Solution

A full-stack online grocery store application built with React.js, Node.js, Express.js, and MongoDB. Features include user authentication, product management, shopping cart, order tracking, payment integration with Stripe, and comprehensive admin dashboard.

## 🚀 Features

### 👥 User Features
- **User Registration & Authentication** - Secure JWT-based authentication
- **Product Browsing** - Browse products by categories (Vegetables, Fruits, Dairy, etc.)
- **Search & Filter** - Search products and filter by category
- **Shopping Cart** - Add/remove items, quantity management
- **Multiple Payment Options** - Cash on Delivery (COD) and Online Payment (Stripe)
- **Order Tracking** - Real-time order status tracking with tracking IDs
- **Order History** - View past orders with detailed information
- **Address Management** - Save and manage delivery addresses
- **Responsive Design** - Mobile-friendly interface

### 🏪 Seller/Admin Features
- **Admin Dashboard** - Comprehensive management interface
- **Product Management** - Add, edit, delete products with image uploads
- **Inventory Management** - Toggle stock status (In Stock/Out of Stock)
- **Order Management** - View and update order status
- **Order Statistics** - Analytics and insights dashboard
- **File Upload System** - Local storage and Cloudinary support
- **Secure Admin Panel** - Protected routes with authentication

### 💳 Payment System
- **Stripe Integration** - Secure online payments in Indian Rupees (INR)
- **Cash on Delivery** - COD option with order confirmation
- **Order Confirmation** - Immediate order status updates
- **Payment Tracking** - Real-time payment status monitoring

### � Order Tracking System
- **Auto-generated Tracking IDs** - Format: GE{timestamp}{random}
- **Order Status Management** - Pending → Processing → Shipped → Out for Delivery → Delivered
- **Tracking History** - Complete audit trail of order progress
- **Estimated Delivery** - Automatic delivery date calculation
- **Public Tracking** - Track orders using tracking ID only

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notification system
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Cloud image storage
- **Stripe** - Payment processing

## � Project Structure

```
grocery-store-main/
├── client/                     # React frontend
│   ├── public/
│   │   └── assets/            # Static assets (images, icons)
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── seller/        # Seller-specific components
│   │   │   ├── ProductCard.jsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── seller/        # Seller dashboard pages
│   │   │   ├── Home.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   └── MyOrders.jsx
│   │   ├── context/           # React Context
│   │   │   └── AppContext.jsx
│   │   ├── utils/             # Utility functions
│   │   │   └── imageUtils.js
│   │   └── App.jsx            # Main App component
│   ├── .env                   # Environment variables
│   └── package.json
├── server/                     # Node.js backend
│   ├── configs/               # Configuration files
│   │   ├── db.js             # Database connection
│   │   └── multer.js         # File upload config
│   ├── controllers/           # Route controllers
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── sellerController.js
│   ├── middleware/            # Custom middleware
│   │   ├── authUser.js
│   │   └── authSeller.js
│   ├── models/                # Database models
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/                # API routes
│   │   ├── userRoute.js
│   │   ├── productRoute.js
│   │   ├── orderRoute.js
│   │   └── sellerRoute.js
│   ├── uploads/               # Local file storage
│   ├── .env                   # Environment variables
│   ├── seed.js               # Database seeder
│   └── server.js             # Main server file
├── package.json               # Root package.json
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd grocery-store-main
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install

# Return to root directory
cd ..
```

### 3. Environment Configuration

#### Server Environment Variables (`server/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/grocery
JWT_SECRET=mysecretkey123

# Seller credentials
SELLER_EMAIL=admin@grocery.com
SELLER_PASSWORD=admin123

# Cloudinary (for image uploads)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe (for payments)
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOKS_SECRET=your_webhook_secret
```

#### Client Environment Variables (`client/.env`)
```env
VITE_BACKEND_URL=http://localhost:5000
VITE_CURRENCY=₹
```

### 4. Database Setup

#### Start MongoDB
```bash
# Linux/Mac
sudo systemctl start mongod

# Windows
net start MongoDB

# Or run manually
mongod --dbpath=/path/to/data/directory
```

#### Seed Database (Optional)
```bash
cd server
node seed.js
cd ..
```

### 5. Start the Application

#### Option 1: Start Everything (Recommended)
```bash
npm start
```

#### Option 2: Start Separately
```bash
# Terminal 1 - Backend
cd server
npm run server

# Terminal 2 - Frontend
cd client
npm run dev
```

## 🌐 Application URLs

- **Frontend (Customer App):** http://localhost:5173
- **Seller Dashboard:** http://localhost:5173/seller
- **Backend API:** http://localhost:5000

## 🔑 Default Login Credentials

### Seller/Admin Login
- **Email:** admin@grocery.com
- **Password:** admin123

### Test User
- **Email:** test@example.com
- **Password:** test123

## � API Documentation

### Authentication Endpoints

#### User Authentication
```bash
POST /api/user/register     # User registration
POST /api/user/login        # User login
GET  /api/user/is-auth      # Check user authentication
```

#### Seller Authentication
```bash
POST /api/seller/login      # Seller login
GET  /api/seller/is-auth    # Check seller authentication
GET  /api/seller/logout     # Seller logout
```

### Product Management

#### Product Operations
```bash
GET  /api/product/list      # Get all products
GET  /api/product/:id       # Get product by ID
POST /api/product/add       # Add new product (Seller only)
POST /api/product/stock     # Update stock status (Seller only)
```

### Order Management

#### Order Operations
```bash
POST /api/order/cod         # Place COD order
POST /api/order/stripe      # Place Stripe order
GET  /api/order/user        # Get user orders
GET  /api/order/admin/all   # Get all orders (Admin)
PUT  /api/order/admin/status/:orderId  # Update order status (Admin)
```

#### Order Tracking
```bash
GET  /api/order/track/:trackingId      # Track order by tracking ID
GET  /api/order/admin/stats            # Get order statistics (Admin)
```

### File Upload
```bash
POST /api/product/add       # Upload product images (multipart/form-data)
```

## 🎯 Usage Guide

### For Customers

1. **Browse Products**
   - Visit the home page
   - Browse by categories or search for specific items
   - View product details and ratings

2. **Shopping & Checkout**
   - Add items to cart
   - Review cart and proceed to checkout
   - Choose payment method (COD or Online)
   - Enter delivery address

3. **Order Tracking**
   - View order history in "My Orders"
   - Track orders using tracking ID
   - Check order status and estimated delivery

### For Sellers/Admins

1. **Access Admin Panel**
   - Navigate to `/seller`
   - Login with admin credentials
   - Access dashboard features

2. **Product Management**
   - Add new products with images
   - Manage existing products
   - Toggle stock status (In Stock/Out of Stock)

3. **Order Management**
   - View all customer orders
   - Update order status
   - Monitor order statistics

## � Available Scripts

### Root Level
```bash
npm start          # Start both frontend and backend
npm run server     # Start only backend
npm run client     # Start only frontend
npm run dev        # Development mode
```

### Server Scripts
```bash
npm run server     # Start server with nodemon
node seed.js       # Seed database with sample data
```

### Client Scripts
```bash
npm run dev        # Start Vite development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🚨 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Check connection
mongosh --eval "db.adminCommand('ismaster')"
```

#### Port Already in Use
```bash
# Check what's using the port
lsof -i :5000
lsof -i :5173

# Kill process
kill -9 <PID>
```

#### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules server/node_modules
npm install
cd client && npm install
cd ../server && npm install
```

#### Image Upload Issues
- Ensure `server/uploads` directory exists
- Check file permissions
- Verify Cloudinary credentials (if using cloud storage)

#### Payment Issues
- Verify Stripe secret keys
- Check webhook endpoints
- Ensure proper currency settings (INR)

### Environment Issues

#### Vite Environment Variables
- Ensure variables start with `VITE_`
- Restart development server after changes
- Check browser console for environment variable access

#### Server Environment Variables
- Verify `.env` file location in server directory
- Check for typos in variable names
- Ensure no spaces around `=` sign

## 📦 Sample Data

The application includes a seeder script that populates the database with:
- **20+ Products** across different categories
- **Sample Users** for testing
- **Admin/Seller Account** for management
- **Product Categories** (Vegetables, Fruits, Dairy, Beverages, etc.)

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for password security
- **Protected Routes** - Authentication middleware
- **Input Validation** - Server-side validation
- **CORS Configuration** - Proper cross-origin settings
- **Environment Variables** - Sensitive data protection

## 🎨 UI/UX Features

- **Responsive Design** - Mobile and desktop optimized
- **Loading States** - User feedback during operations
- **Error Handling** - Graceful error management
- **Toast Notifications** - Real-time user feedback
- **Image Optimization** - Efficient image loading
- **Smooth Navigation** - React Router implementation

## 📈 Performance Optimizations

- **Image Compression** - Optimized image storage
- **Database Indexing** - Efficient queries
- **Lazy Loading** - On-demand component loading
- **Caching** - Strategic data caching
- **Code Splitting** - Optimized bundle sizes

## 🌟 Advanced Features

### Order Tracking System
- Auto-generated tracking IDs
- Real-time status updates
- Estimated delivery calculation
- Tracking history audit trail

### Payment Integration
- Stripe payment processing
- Indian Rupee (INR) support
- Webhook handling
- Payment status tracking

### File Management
- Local and cloud storage support
- Image compression
- Multiple image uploads
- File type validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## � License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## 🔄 Future Enhancements

- **Mobile App** - React Native implementation
- **Advanced Analytics** - Detailed sales reports
- **Inventory Alerts** - Low stock notifications
- **Multi-vendor Support** - Multiple seller accounts
- **Wishlist Feature** - Save favorite products
- **Review System** - Product ratings and reviews
- **Coupon System** - Discount codes and offers
- **Email Notifications** - Order confirmations and updates

---

**Built with ❤️ using React.js, Node.js, and MongoDB**
