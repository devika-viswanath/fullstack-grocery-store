// server/configs/multer.js
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import path from "path";

// Check if Cloudinary is properly configured
const isCloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME && 
                               process.env.CLOUDINARY_API_KEY && 
                               process.env.CLOUDINARY_API_SECRET &&
                               process.env.CLOUDINARY_CLOUD_NAME !== 'dcfru82wr' &&
                               process.env.CLOUDINARY_API_KEY !== '123456789012345';

let storage;

if (isCloudinaryConfigured) {
  // Use Cloudinary storage if properly configured
  storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'grocery-products',
      allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
      public_id: (req, file) => `product-${Date.now()}-${Math.round(Math.random() * 1E9)}`,
    },
  });
  console.log("✅ Using Cloudinary storage for file uploads");
} else {
  // Use local storage as fallback
  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/') // Make sure this directory exists
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname));
    }
  });
  console.log("⚠️  Using local storage for file uploads (Cloudinary not configured)");
}

export const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});
