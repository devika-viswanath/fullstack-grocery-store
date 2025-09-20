import mongoose from 'mongoose';
import Order from './models/Order.js';
import User from './models/User.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

async function testOrderFlow() {
  try {
    console.log('\n📊 CURRENT ORDER STATUS REPORT\n');
    
    // Get all orders
    const allOrders = await Order.find({}).populate('userId', 'name email');
    console.log(`📦 Total Orders: ${allOrders.length}`);
    
    // Group by payment type and status
    const statusBreakdown = {};
    const paymentTypeBreakdown = { COD: 0, Online: 0 };
    
    allOrders.forEach(order => {
      // Payment type count
      paymentTypeBreakdown[order.paymentType]++;
      
      // Status breakdown
      const key = `${order.paymentType} - ${order.status} - ${order.isPaid ? 'Paid' : 'Unpaid'}`;
      statusBreakdown[key] = (statusBreakdown[key] || 0) + 1;
    });
    
    console.log('\n💳 Payment Type Breakdown:');
    Object.entries(paymentTypeBreakdown).forEach(([type, count]) => {
      console.log(`   ${type}: ${count} orders`);
    });
    
    console.log('\n📋 Detailed Status Breakdown:');
    Object.entries(statusBreakdown).forEach(([status, count]) => {
      console.log(`   ${status}: ${count} orders`);
    });
    
    // Test user order visibility (assuming there's at least one user)
    const firstUser = await User.findOne({});
    if (firstUser) {
      console.log(`\n👤 Testing order visibility for user: ${firstUser.name}`);
      
      // Simulate the getUserOrder query
      const visibleOrders = await Order.find({
        userId: firstUser._id,
        $or: [
          { paymentType: "COD" },
          { paymentType: "Online", isPaid: true },
          { 
            paymentType: "Online", 
            isPaid: false,
            status: { 
              $in: ["Order Placed", "Payment Processing", "Payment Pending"] 
            }
          }
        ],
      }).sort({ createdAt: -1 });
      
      console.log(`   📦 Visible orders for this user: ${visibleOrders.length}`);
      
      visibleOrders.forEach((order, index) => {
        console.log(`   ${index + 1}. ${order.paymentType} - ${order.status} - $${order.amount/100} - ${order.isPaid ? 'Paid' : 'Unpaid'}`);
      });
    }
    
    // Check for problematic orders
    const pendingOnlineOrders = await Order.find({
      paymentType: "Online",
      isPaid: false,
      status: { $nin: ["Payment Failed", "Payment Expired"] }
    });
    
    if (pendingOnlineOrders.length > 0) {
      console.log(`\n⚠️  Found ${pendingOnlineOrders.length} pending online orders:`);
      pendingOnlineOrders.forEach((order, index) => {
        console.log(`   ${index + 1}. Order ${order._id} - Status: ${order.status} - Created: ${order.createdAt}`);
      });
    }
    
    console.log('\n✅ Order flow test completed!\n');
    
  } catch (error) {
    console.error('❌ Error testing order flow:', error);
  } finally {
    mongoose.connection.close();
  }
}

testOrderFlow();
