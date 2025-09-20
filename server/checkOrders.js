import mongoose from "mongoose";
import Order from "./models/Order.js";

// Connect to database
const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected");
    });
    await mongoose.connect('mongodb://localhost:27017/grocery');
};

const checkOrders = async () => {
    try {
        await connectDB();
        
        console.log("\n🔍 Checking Order Status...");
        console.log("==============================");
        
        // Get all orders
        const orders = await Order.find().sort({ createdAt: -1 });
        
        if (orders.length === 0) {
            console.log("📦 No orders found in database");
            return;
        }
        
        console.log(`📊 Found ${orders.length} orders:\n`);
        
        orders.forEach((order, index) => {
            console.log(`${index + 1}. Order ID: ${order._id}`);
            console.log(`   💰 Payment Type: ${order.paymentType}`);
            console.log(`   ✅ Is Paid: ${order.isPaid}`);
            console.log(`   📋 Status: ${order.status}`);
            console.log(`   💵 Amount: ₹${order.amount}`);
            console.log(`   📅 Created: ${order.createdAt.toLocaleDateString()}`);
            console.log("");
        });
        
        // Check for problematic orders
        const unpaidOnlineOrders = orders.filter(order => 
            order.paymentType === "Online" && !order.isPaid
        );
        
        const paidCODOrders = orders.filter(order => 
            order.paymentType === "COD" && order.isPaid
        );
        
        if (unpaidOnlineOrders.length > 0) {
            console.log("⚠️  Issues Found:");
            console.log(`   ${unpaidOnlineOrders.length} online orders are not marked as paid`);
        }
        
        if (paidCODOrders.length > 0) {
            console.log("⚠️  Issues Found:");
            console.log(`   ${paidCODOrders.length} COD orders are incorrectly marked as paid`);
        }
        
        console.log("\n🔧 Order Query Filters:");
        console.log("========================");
        
        // Test the filters used in getUserOrder and getAllOrder
        const validOrders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }],
        });
        
        console.log(`📋 Orders shown to users/sellers: ${validOrders.length}`);
        console.log(`📋 Total orders in database: ${orders.length}`);
        
        if (validOrders.length !== orders.length) {
            const hiddenOrders = orders.length - validOrders.length;
            console.log(`⚠️  ${hiddenOrders} orders are hidden from users (likely unpaid online orders)`);
        }
        
    } catch (error) {
        console.error("❌ Error:", error.message);
    } finally {
        mongoose.connection.close();
    }
};

checkOrders();
