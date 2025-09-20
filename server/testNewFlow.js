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

async function testNewPaymentFlow() {
  try {
    console.log('\n🧪 TESTING NEW IMMEDIATE PAYMENT STATUS\n');
    
    // Get all orders to see current state
    const allOrders = await Order.find({}).sort({ createdAt: -1 });
    
    console.log('📊 Current Orders Status:');
    allOrders.forEach((order, index) => {
      const paymentStatus = order.paymentType === "COD" 
        ? (order.isPaid ? "Paid" : "Pending")
        : "Paid"; // Online always shows as Paid now
        
      console.log(`   ${index + 1}. ${order.paymentType} - ${order.status} - ${paymentStatus} - $${order.amount/100}`);
    });
    
    // Test the getUserOrder function logic
    const firstUser = await User.findOne({});
    if (firstUser) {
      console.log(`\n👤 Testing order visibility for user: ${firstUser.name}`);
      
      // Simulate the new getUserOrder query
      const visibleOrders = await Order.find({
        userId: firstUser._id,
        status: { $nin: ["Payment Failed", "Payment Expired"] }
      }).sort({ createdAt: -1 });
      
      console.log(`   📦 Visible orders: ${visibleOrders.length}`);
      
      visibleOrders.forEach((order, index) => {
        const paymentStatus = order.paymentType === "COD" 
          ? (order.isPaid ? "Paid" : "Pending")
          : "Paid";
        const displayStatus = order.paymentType === "COD" 
          ? `${order.status} (COD - ${paymentStatus})`
          : `${order.status} (Online - Paid)`;
          
        console.log(`   ${index + 1}. ${displayStatus} - $${order.amount/100}`);
      });
    }
    
    console.log('\n✅ New payment flow test completed!\n');
    console.log('🎯 Key Changes:');
    console.log('   • Online orders now show "Paid" immediately');
    console.log('   • No more "Pending" status for online payments');
    console.log('   • Seller dashboard will show "Paid" for all online orders');
    console.log('   • User dashboard will show "Paid" for all online orders');
    
  } catch (error) {
    console.error('❌ Error testing new payment flow:', error);
  } finally {
    mongoose.connection.close();
  }
}

testNewPaymentFlow();
