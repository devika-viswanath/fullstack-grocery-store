import mongoose from "mongoose";
import "dotenv/config";

// Simple product model for seeding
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

// Sample products data
const sampleProducts = [
  {
    name: "Fresh Apples",
    description: ["Fresh red apples", "Rich in vitamins", "Perfect for healthy snacking"],
    price: 150,
    offerPrice: 120,
    image: ["/assets/apple_image.png"],
    category: "Fruits",
    inStock: true
  },
  {
    name: "Amul Milk 1L",
    description: ["Fresh cow milk", "Rich in calcium", "Daily essential"],
    price: 60,
    offerPrice: 55,
    image: ["/assets/amul_milk_image.png"],
    category: "Dairy",
    inStock: true
  },
  {
    name: "Brown Bread",
    description: ["Whole wheat bread", "Healthy option", "Perfect for breakfast"],
    price: 40,
    offerPrice: 35,
    image: ["/assets/brown_bread_image.png"],
    category: "Bakery",
    inStock: true
  },
  {
    name: "Fresh Bananas",
    description: ["Ripe yellow bananas", "Rich in potassium", "Energy booster"],
    price: 80,
    offerPrice: 70,
    image: ["/assets/banana_image_1.png"],
    category: "Fruits",
    inStock: true
  },
  {
    name: "Basmati Rice 1kg",
    description: ["Premium basmati rice", "Long grain", "Aromatic"],
    price: 180,
    offerPrice: 160,
    image: ["/assets/basmati_rice_image.png"],
    category: "Grains",
    inStock: true
  },
  {
    name: "Farm Fresh Eggs",
    description: ["Free range eggs", "Rich in protein", "Pack of 12"],
    price: 120,
    offerPrice: 110,
    image: ["/assets/eggs_image.png"],
    category: "Dairy",
    inStock: true
  },
  {
    name: "Fresh Carrots",
    description: ["Organic carrots", "Rich in beta-carotene", "Good for eyes"],
    price: 60,
    offerPrice: 50,
    image: ["/assets/carrot_image.png"],
    category: "Vegetables",
    inStock: true
  },
  {
    name: "Coca Cola 1L",
    description: ["Refreshing cola drink", "Chilled beverage", "Perfect for parties"],
    price: 80,
    offerPrice: 70,
    image: ["/assets/coca_cola_image.png"],
    category: "Drinks",
    inStock: true
  },
  {
    name: "Fresh Spinach",
    description: ["Organic spinach leaves", "Rich in iron", "Perfect for salads"],
    price: 40,
    offerPrice: 35,
    image: ["/assets/spinach_image_1.png"],
    category: "Vegetables",
    inStock: true
  },
  {
    name: "Red Onions",
    description: ["Fresh red onions", "Essential cooking ingredient", "High quality"],
    price: 50,
    offerPrice: 45,
    image: ["/assets/onion_image_1.png"],
    category: "Vegetables",
    inStock: true
  },
  {
    name: "Fresh Mangoes",
    description: ["Sweet ripe mangoes", "King of fruits", "Rich in vitamins"],
    price: 200,
    offerPrice: 180,
    image: ["/assets/mango_image_1.png"],
    category: "Fruits",
    inStock: true
  },
  {
    name: "Green Grapes",
    description: ["Fresh green grapes", "Sweet and juicy", "Perfect snack"],
    price: 120,
    offerPrice: 100,
    image: ["/assets/grapes_image_1.png"],
    category: "Fruits",
    inStock: true
  },
  {
    name: "Fresh Paneer",
    description: ["Homemade paneer", "Rich in protein", "Perfect for curries"],
    price: 150,
    offerPrice: 140,
    image: ["/assets/paneer_image.png"],
    category: "Dairy",
    inStock: true
  },
  {
    name: "Pepsi 1L",
    description: ["Refreshing cola drink", "Chilled beverage", "Great taste"],
    price: 75,
    offerPrice: 65,
    image: ["/assets/pepsi_image.png"],
    category: "Drinks",
    inStock: true
  },
  {
    name: "Sprite 1L",
    description: ["Lemon lime soda", "Refreshing drink", "Clear and crisp"],
    price: 75,
    offerPrice: 65,
    image: ["/assets/sprite_image_1.png"],
    category: "Drinks",
    inStock: true
  },
  {
    name: "Maggi Noodles",
    description: ["Instant noodles", "Quick meal", "Delicious taste"],
    price: 30,
    offerPrice: 25,
    image: ["/assets/maggi_image.png"],
    category: "Instant",
    inStock: true
  },
  {
    name: "Top Ramen",
    description: ["Instant ramen noodles", "Quick cooking", "Tasty and filling"],
    price: 25,
    offerPrice: 22,
    image: ["/assets/top_ramen_image.png"],
    category: "Instant",
    inStock: true
  },
  {
    name: "Butter Croissant",
    description: ["Fresh baked croissant", "Buttery and flaky", "Perfect for breakfast"],
    price: 45,
    offerPrice: 40,
    image: ["/assets/butter_croissant_image.png"],
    category: "Bakery",
    inStock: true
  },
  {
    name: "Chocolate Cake",
    description: ["Rich chocolate cake", "Perfect for celebrations", "Moist and delicious"],
    price: 350,
    offerPrice: 320,
    image: ["/assets/chocolate_cake_image.png"],
    category: "Bakery",
    inStock: true
  },
  {
    name: "Quinoa 500g",
    description: ["Organic quinoa", "Super grain", "High in protein"],
    price: 250,
    offerPrice: 220,
    image: ["/assets/quinoa_image.png"],
    category: "Grains",
    inStock: true
  }
];

async function seedProducts() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log("Sample products inserted successfully!");

    console.log(`Added ${sampleProducts.length} products to the database`);
    
  } catch (error) {
    console.error("Error seeding products:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
}

seedProducts();
