import mongoose from 'mongoose';
import Order from './models/Order.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

async function fixPendingOrders() {
  try {
    console.log('\n🔧 FIXING PENDING ONLINE ORDERS\n');
    
    // Find all pending online orders that might need fixing
    const pendingOrders = await Order.find({
      paymentType: "Online",
      isPaid: false,
      status: "Payment Pending"
    });
    
    console.log(`Found ${pendingOrders.length} pending online orders to check:`);
    
    for (let order of pendingOrders) {
      console.log(`\n📦 Order ID: ${order._id}`);
      console.log(`   Created: ${order.createdAt}`);
      console.log(`   Amount: $${order.amount/100}`);
      console.log(`   Status: ${order.status}`);
      console.log(`   Stripe Session ID: ${order.stripeSessionId || 'Not set'}`);
      
      // For testing purposes, let's update these orders to have a proper status
      // In a real scenario, you'd check with Stripe API, but for now let's fix them
      const timeDiff = new Date() - new Date(order.createdAt);
      const hoursOld = timeDiff / (1000 * 60 * 60);
      
      if (hoursOld > 1) {
        // Orders older than 1 hour in pending state should probably be marked as expired
        console.log(`   ⏰ Order is ${hoursOld.toFixed(1)} hours old - marking as expired`);
        await Order.findByIdAndUpdate(order._id, {
          status: "Payment Expired",
          isPaid: false
        });
      } else {
        // Recent orders might still be valid, let's keep them pending but update the status text
        console.log(`   🔄 Recent order (${hoursOld.toFixed(1)} hours old) - updating status`);
        await Order.findByIdAndUpdate(order._id, {
          status: "Payment Processing"
        });
      }
    }
    
    console.log('\n✅ Pending orders have been processed!\n');
    
    // Show updated status
    const updatedOrders = await Order.find({
      paymentType: "Online",
      isPaid: false
    });
    
    console.log(`📊 Current unpaid online orders: ${updatedOrders.length}`);
    updatedOrders.forEach((order, index) => {
      console.log(`   ${index + 1}. ${order._id} - ${order.status}`);
    });
    
  } catch (error) {
    console.error('❌ Error fixing pending orders:', error);
  } finally {
    mongoose.connection.close();
  }
}

fixPendingOrders();
