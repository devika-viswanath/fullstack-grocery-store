import mongoose from "mongoose";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";
import Address from "./models/Address.js";
import bcrypt from "bcryptjs";

// Connect to database
const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected");
    });
    await mongoose.connect('mongodb://127.0.0.1:27017/grocery');
};

const createSampleOrderFlow = async () => {
    try {
        await connectDB();
        
        console.log("\n🧪 Creating Sample Order Tracking Flow");
        console.log("======================================");

        // 1. Create/Find a test user
        let testUser = await User.findOne({ email: 'test@example.com' });
        if (!testUser) {
            const hashedPassword = await bcrypt.hash('test123', 10);
            testUser = await User.create({
                name: 'Test User',
                email: 'test@example.com',
                password: hashedPassword,
                cartItems: {}
            });
            console.log("✅ Created test user: test@example.com");
        } else {
            console.log("✅ Found existing test user: test@example.com");
        }

        // 2. Create/Find a test address
        let testAddress = await Address.findOne({ userId: testUser._id });
        if (!testAddress) {
            testAddress = await Address.create({
                userId: testUser._id,
                firstName: 'John',
                lastName: 'Doe',
                email: 'test@example.com',
                street: '123 Main Street',
                city: 'Sample City',
                state: 'CA',
                zipcode: '12345',
                country: 'USA',
                phone: '123-456-7890'
            });
            console.log("✅ Created test address");
        } else {
            console.log("✅ Found existing test address");
        }

        // 3. Get some products for the order
        const products = await Product.find({ inStock: true }).limit(3);
        if (products.length === 0) {
            console.log("❌ No products found. Please run the product seeding script first.");
            return;
        }

        // 4. Create sample orders with different statuses
        const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
        
        for (let i = 0; i < 5; i++) {
            const selectedProducts = products.slice(0, Math.floor(Math.random() * 3) + 1);
            const orderItems = selectedProducts.map(product => ({
                product: product._id,
                quantity: Math.floor(Math.random() * 3) + 1
            }));

            const totalAmount = orderItems.reduce((sum, item) => {
                const product = products.find(p => p._id.toString() === item.product.toString());
                return sum + (product.offerPrice * item.quantity);
            }, 0);

            const order = await Order.create({
                userId: testUser._id,
                items: orderItems,
                amount: totalAmount + Math.floor(totalAmount * 0.02), // Add 2% tax
                address: testAddress._id,
                paymentType: Math.random() > 0.5 ? 'Online' : 'COD',
                isPaid: Math.random() > 0.3,
                status: orderStatuses[i]
            });

            console.log(`✅ Created order ${i + 1}:`);
            console.log(`   Tracking ID: ${order.trackingId}`);
            console.log(`   Status: ${order.status}`);
            console.log(`   Amount: $${order.amount}`);
            console.log(`   Items: ${order.items.length}`);
            console.log(`   Estimated Delivery: ${order.estimatedDelivery?.toDateString()}`);
            console.log(`   Courier: ${order.courierPartner}`);
            console.log("");
        }

        // 5. Demonstrate status update
        const sampleOrder = await Order.findOne({ status: 'Processing' });
        if (sampleOrder) {
            console.log("🔄 Demonstrating Status Update:");
            console.log(`   Order: ${sampleOrder.trackingId}`);
            console.log(`   Current Status: ${sampleOrder.status}`);
            
            sampleOrder.status = 'Shipped';
            sampleOrder.trackingHistory.push({
                status: 'Shipped',
                timestamp: new Date(),
                note: 'Your order has been shipped and is on its way!',
                updatedBy: 'System Demo'
            });
            
            await sampleOrder.save();
            console.log(`   ✅ Updated Status: ${sampleOrder.status}`);
            console.log(`   📋 Tracking History: ${sampleOrder.trackingHistory.length} entries`);
        }

        console.log("\n🎉 Sample Order Flow Creation Complete!");
        console.log("\nHow to test:");
        console.log("1. 🌐 Frontend: http://localhost:5173");
        console.log("2. 👤 User Login: test@example.com / test123");
        console.log("3. 🛒 Check 'My Orders' page to see tracking");
        console.log("4. 👨‍💼 Admin Login: admin@grocery.com / admin123");
        console.log("5. 📊 Check 'Order Management' for admin controls");
        console.log("6. 🔍 Test tracking with any of the generated tracking IDs");
        
        console.log("\n📱 API Endpoints:");
        console.log("- GET /api/order/my-orders (User orders with tracking)");
        console.log("- GET /api/order/track/:trackingId (Public tracking)");
        console.log("- GET /api/order/admin/all (Admin: All orders)");
        console.log("- PUT /api/order/admin/:orderId/status (Admin: Update status)");
        console.log("- GET /api/order/admin/stats (Admin: Statistics)");

    } catch (error) {
        console.error("Error creating sample orders:", error);
    } finally {
        mongoose.connection.close();
    }
};

// Run the sample flow
createSampleOrderFlow();
