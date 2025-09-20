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

async function simulateSuccessfulPayment() {
  try {
    console.log('\n💳 SIMULATING SUCCESSFUL PAYMENTS\n');
    
    // Find orders in "Payment Processing" status
    const processingOrders = await Order.find({
      paymentType: "Online",
      isPaid: false,
      status: "Payment Processing"
    });
    
    console.log(`Found ${processingOrders.length} orders to mark as paid:`);
    
    for (let order of processingOrders) {
      console.log(`\n✅ Processing payment for Order ${order._id}`);
      console.log(`   Amount: $${order.amount/100}`);
      console.log(`   User ID: ${order.userId}`);
      
      // Update order as paid (simulate webhook success)
      const updatedOrder = await Order.findByIdAndUpdate(
        order._id,
        {
          isPaid: true,
          status: "Payment Completed",
          paymentIntentId: `pi_test_${Date.now()}`, // Fake payment intent for testing
          updatedAt: new Date()
        },
        { new: true }
      );
      
      if (updatedOrder) {
        console.log(`   💰 Order ${order._id} marked as PAID`);
        
        // Ensure cart is cleared for this user (backup)
        await User.findByIdAndUpdate(order.userId, { cartItems: {} });
        console.log(`   🧹 Cart cleared for user ${order.userId}`);
      }
    }
    
    console.log('\n🎉 All pending payments have been processed!\n');
    
    // Show final status
    const finalCheck = await Order.find({
      paymentType: "Online"
    }).sort({ createdAt: -1 });
    
    console.log('📊 FINAL ONLINE ORDERS STATUS:');
    finalCheck.forEach((order, index) => {
      const status = order.isPaid ? '✅ PAID' : '⏳ UNPAID';
      console.log(`   ${index + 1}. ${order._id} - ${order.status} - ${status} - $${order.amount/100}`);
    });
    
  } catch (error) {
    console.error('❌ Error simulating payments:', error);
  } finally {
    mongoose.connection.close();
  }
}

simulateSuccessfulPayment();
