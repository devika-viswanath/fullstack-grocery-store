import mongoose from "mongoose";
import Product from "./models/Product.js";

// Connect to database
const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected");
    });
    await mongoose.connect('mongodb://localhost:27017/grocery');
};

const testStockToggle = async () => {
    try {
        await connectDB();
        
        // Get some products to test with
        const products = await Product.find().limit(3);
        console.log("\n🧪 Testing Stock Toggle Functionality");
        console.log("=====================================");
        
        for (const product of products) {
            const currentStock = product.inStock;
            const newStock = !currentStock;
            
            console.log(`\n📦 Product: ${product.name}`);
            console.log(`   Current stock: ${currentStock ? '✅ In Stock' : '❌ Out of Stock'}`);
            console.log(`   Toggling to: ${newStock ? '✅ In Stock' : '❌ Out of Stock'}`);
            
            // Update the stock
            await Product.findByIdAndUpdate(product._id, { inStock: newStock });
            
            // Verify the change
            const updatedProduct = await Product.findById(product._id);
            const success = updatedProduct.inStock === newStock;
            
            console.log(`   Result: ${success ? '✅ SUCCESS' : '❌ FAILED'}`);
            
            if (success) {
                console.log(`   Status: Product is now ${newStock ? 'available to customers' : 'hidden from customers'}`);
            }
        }
        
        console.log("\n🎉 Stock toggle test completed!");
        console.log("\nTo test in the seller dashboard:");
        console.log("1. Go to http://localhost:5175/seller");
        console.log("2. Login with: admin@grocery.com / password");
        console.log("3. Navigate to 'All Products'");
        console.log("4. Toggle any product's stock status");
        console.log("5. Check customer view to see changes");
        
    } catch (error) {
        console.error("Test failed:", error.message);
    } finally {
        mongoose.connection.close();
    }
};

testStockToggle();
