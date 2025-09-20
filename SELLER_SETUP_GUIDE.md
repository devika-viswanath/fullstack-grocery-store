# Seller Product Management System - Setup & Testing Guide

## 📋 System Overview

The grocery store application now has a fully functional seller/admin panel that allows sellers to:
- ✅ Login with admin credentials
- ✅ Add new products with images
- ✅ View product list
- ✅ Manage orders
- ✅ Update product stock status

## 🔐 Seller Authentication

### Login Credentials:
- **Email**: `admin@grocery.com`
- **Password**: `admin123`

### How to Access:
1. Navigate to: `http://localhost:5174/seller`
2. Enter the credentials above
3. You'll be redirected to the seller dashboard

## 🖼️ Image Upload System

The system supports both **Cloudinary** and **Local Storage**:

### Current Setup (Local Storage):
- Images are stored in `server/uploads/` directory
- Files are served at `/uploads/` endpoint
- Maximum file size: 5MB
- Supported formats: JPG, PNG, JPEG, WEBP

### Cloudinary Setup (Optional):
To use Cloudinary instead, update the `.env` file with your real credentials:
```env
CLOUDINARY_CLOUD_NAME=your-actual-cloud-name
CLOUDINARY_API_KEY=your-actual-api-key
CLOUDINARY_API_SECRET=your-actual-api-secret
```

## 🛠️ Seller Features

### 1. Add Product (`/seller`)
- Upload up to 4 product images
- Fill in product details:
  - Name (required)
  - Description (supports line breaks)
  - Category (dropdown)
  - Price (required)
  - Offer Price (required)
- Real-time image preview
- Form validation

### 2. Product List (`/seller/product-list`)
- View all products
- Toggle stock status (in/out of stock)
- Product management

### 3. Orders (`/seller/orders`)
- View customer orders
- Order details

### 4. Order Management (`/seller/order-management`)
- Advanced order management features
- Update order status

## 🔧 Technical Implementation

### API Endpoints:
- `POST /api/seller/login` - Seller authentication
- `GET /api/seller/is-auth` - Check authentication status
- `GET /api/seller/logout` - Logout
- `POST /api/product/add` - Add new product (requires seller auth)
- `POST /api/product/stock` - Update stock status
- `GET /api/product/list` - Get all products

### Authentication:
- JWT-based authentication
- HttpOnly cookies for security
- 7-day token expiration
- Protected routes with middleware

### File Upload:
- Multer middleware for handling multipart/form-data
- Automatic file type validation
- Unique filename generation
- Error handling for invalid files

## 🧪 Testing Instructions

### Test Product Addition:
1. Login to seller panel at `/seller`
2. Upload 1-4 images (click the upload areas)
3. Fill in all required fields:
   - Product Name: "Test Product"
   - Description: "This is a test product"
   - Category: Select any category
   - Price: 100
   - Offer Price: 80
4. Click "ADD" button
5. Check for success toast notification
6. Verify product appears in Product List

### Test Navigation:
1. Use sidebar to navigate between sections
2. Verify all routes work correctly:
   - Add Product (default)
   - Product List
   - Orders
   - Order Management

### Test Authentication:
1. Logout from seller panel
2. Try accessing `/seller/product-list` directly
3. Should be redirected to login
4. Login again and access should be restored

## 🐛 Common Issues & Solutions

### Issue: Images not uploading
**Solution**: Check that the `server/uploads/` directory exists and has write permissions

### Issue: "Authentication required" error
**Solution**: Ensure you're logged in as seller and cookies are enabled

### Issue: Categories not loading
**Solution**: Check that the `assets.js` file contains the categories array

### Issue: Cloudinary errors
**Solution**: Either configure real Cloudinary credentials or ignore (local storage will be used)

## 📁 File Structure

```
server/
├── configs/
│   ├── cloudinary.js      # Cloudinary configuration
│   └── multer.js          # File upload handling
├── controllers/
│   ├── productController.js # Product CRUD operations
│   └── sellerController.js  # Seller authentication
├── middleware/
│   └── authSeller.js      # Seller authentication middleware
├── models/
│   └── Product.js         # Product database schema
├── routes/
│   ├── productRoute.js    # Product API routes
│   └── sellerRoute.js     # Seller API routes
└── uploads/               # Local file storage (created automatically)

client/src/
├── components/seller/
│   └── SellerLogin.jsx    # Seller login form
├── pages/seller/
│   ├── SellerLayout.jsx   # Seller dashboard layout
│   ├── AddProduct.jsx     # Add product form
│   ├── ProductList.jsx    # Product listing
│   ├── Orders.jsx         # Order viewing
│   └── OrderManagement.jsx # Advanced order management
└── context/
    └── AppContext.jsx     # Global state with seller auth
```

## 🎯 Next Steps

1. **Test the seller functionality** by following the testing instructions above
2. **Configure Cloudinary** if you want cloud storage for images
3. **Add more product management features** (edit, delete products)
4. **Enhance order management** with status updates and tracking
5. **Add analytics dashboard** for sales insights

## ✅ Verification Checklist

- [ ] Seller login works with provided credentials
- [ ] Product addition form accepts all required fields
- [ ] Image upload works (local storage)
- [ ] Products appear in product list after addition
- [ ] Navigation between seller pages works
- [ ] Logout functionality works
- [ ] Authentication protects seller routes
- [ ] Toast notifications appear for success/error states

The seller system is now fully functional and ready for testing! 🚀
