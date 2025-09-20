import mongoose from "mongoose";
import Order from "./models/Order.js";

// Connect to database
const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected");
    });
    await mongoose.connect('mongodb://localhost:27017/grocery');
};

const fixOnlineOrders = async () => {
    try {
        await connectDB();
        
        console.log("\n🔧 Fixing Online Order Payment Status...");
        console.log("=========================================");
        
        // Find all unpaid online orders
        const unpaidOnlineOrders = await Order.find({
            paymentType: "Online",
            isPaid: false
        });
        
        if (unpaidOnlineOrders.length === 0) {
            console.log("✅ No unpaid online orders found!");
            return;
        }
        
        console.log(`📦 Found ${unpaidOnlineOrders.length} unpaid online orders`);
        console.log("\nUpdating orders...");
        
        // Update all unpaid online orders to paid status
        const result = await Order.updateMany(
            {
                paymentType: "Online",
                isPaid: false
            },
            {
                $set: {
                    isPaid: true,
                    status: "Payment Completed"
                }
            }
        );
        
        console.log(`✅ Updated ${result.modifiedCount} orders`);
        
        // Verify the changes
        const verifyOrders = await Order.find({
            paymentType: "Online"
        }).sort({ createdAt: -1 });
        
        console.log("\n📋 Online Orders Status After Fix:");
        console.log("===================================");
        
        verifyOrders.forEach((order, index) => {
            console.log(`${index + 1}. Order ID: ${order._id.toString().slice(-8)}`);
            console.log(`   💰 Payment Type: ${order.paymentType}`);
            console.log(`   ✅ Is Paid: ${order.isPaid}`);
            console.log(`   📋 Status: ${order.status}`);
            console.log(`   💵 Amount: ₹${order.amount}`);
            console.log("");
        });
        
        // Check how many orders are now visible
        const visibleOrders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }],
        });
        
        const totalOrders = await Order.countDocuments();
        
        console.log("📊 Final Status:");
        console.log("================");
        console.log(`📋 Total orders in database: ${totalOrders}`);
        console.log(`👀 Orders visible to users: ${visibleOrders.length}`);
        console.log(`🎉 All orders should now be visible!`);
        
    } catch (error) {
        console.error("❌ Error:", error.message);
    } finally {
        mongoose.connection.close();
    }
};

fixOnlineOrders();
