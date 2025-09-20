import {v2 as cloudinary } from "cloudinary";
import Product from "../models/Product.js";

// Add product : /api/product/add
export const addProduct = async (req, res) => {
    try {
        console.log("Adding product - Request body:", req.body);
        console.log("Adding product - Files:", req.files);
        
        if (!req.body.productData) {
            return res.json({success: false, msg: "Product data is required"});
        }
        
        let productData = JSON.parse(req.body.productData);
        const images = req.files

        // Validate required fields
        if (!productData.name || !productData.category || !productData.price) {
            return res.json({success: false, msg: "Name, category, and price are required"});
        }

        if (!images || images.length === 0) {
            return res.json({success: false, msg: "At least one product image is required"});
        }

        // Handle image URLs based on storage type
        let imagesUrl;
        if (images[0].path && images[0].path.startsWith('http')) {
            // Cloudinary URLs (starts with http/https)
            imagesUrl = images.map(item => item.path);
        } else {
            // Local file paths - convert to accessible URLs
            imagesUrl = images.map(item => `/uploads/${item.filename}`);
        }

        console.log("Image URLs:", imagesUrl);
        console.log("Product data:", productData);

        const newProduct = await Product.create({...productData, image : imagesUrl});
        console.log("Product created:", newProduct);
        
        res.json({success: true, msg: "Product Added Successfully", product: newProduct})
    } catch (error) {
        console.log("Add product error:", error.message);
        res.json({success : false, msg: error.message })
        
    }
};

// Get product : /api/product/list
export const productList = async (req, res) => {
    try {
        const products = await Product.find({})
        res.json({success: true, products })
    }catch (error) {
        console.log(error.message);
        res.json({success : false, msg: error.message })
        
    }
};

// Get single product : /api/product/id
export const productById = async (req, res) => {
    try {
        const {id} = req.body;
        const product = await Product.findById(id);
        res.json({success: true, product })
        
    }catch (error) {
        console.log(error.message);
        res.json({success : false, msg: error.message })
        
    }
};

// Change product in stock : /api/product/stock
export const changeStock = async (req, res) => {
    try {
        const {id, inStock} = req.body;
        
        // Validate inputs
        if (!id) {
            return res.json({success: false, msg: "Product ID is required"});
        }
        
        if (typeof inStock !== 'boolean') {
            return res.json({success: false, msg: "Stock status must be true or false"});
        }
        
        // Update the product
        const updatedProduct = await Product.findByIdAndUpdate(
            id, 
            { inStock }, 
            { new: true }
        );
        
        if (!updatedProduct) {
            return res.json({success: false, msg: "Product not found"});
        }
        
        const statusMessage = inStock ? 
            "Product is now in stock and visible to customers" : 
            "Product marked as out of stock and hidden from customers";
            
        res.json({
            success: true, 
            msg: statusMessage,
            product: {
                id: updatedProduct._id,
                name: updatedProduct.name,
                inStock: updatedProduct.inStock
            }
        });
        
    } catch (error) {
        console.log("Stock update error:", error.message);
        res.json({success : false, msg: "Failed to update stock status: " + error.message });
    } 
};
