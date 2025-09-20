import mongoose from "mongoose";
import "dotenv/config";

// Simple product model for updating stock
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: Array, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number, required: true },
  image: { type: Array, required: true },
  category: { type: String, required: true },
  inStock: { type: Boolean, required: true, default: true },
}, { timestamps: true });

const Product = mongoose.model("product", productSchema);

async function setOutOfStock() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Set some products as out of stock for testing
    const outOfStockProducts = ["Fresh Mangoes", "Pepsi 1L", "Chocolate Cake"];
    
    for (const productName of outOfStockProducts) {
      await Product.updateOne(
        { name: productName },
        { inStock: false }
      );
      console.log(`Set ${productName} as out of stock`);
    }

    console.log("Stock status updated successfully!");
    
  } catch (error) {
    console.error("Error updating stock:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
}

setOutOfStock();
