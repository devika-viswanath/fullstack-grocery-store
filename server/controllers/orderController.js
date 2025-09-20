import stripe from "stripe";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// =======================
// Place Order: STRIPE
// =======================

export const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, address } = req.body;
    const { origin } = req.headers;

    if (!address || items.length === 0) {
      return res.json({ success: false, msg: "Invalid Data" });
    }

    let amount = 0;
    let productData = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      productData.push({
        name: product.name,
        price: product.offerPrice,
        quantity: item.quantity,
      });
      amount += product.offerPrice * item.quantity;
    }

    amount += Math.floor(amount * 0.02); // tax

    const order = await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "Online",
      isPaid: true, // Set as paid immediately for online payments
      status: "Processing" // Use new status system
    });

    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

    const line_items = productData.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.floor(item.price * 1.02 * 100), // includes 2% tax, convert to paise (smallest unit of INR)
      },
      quantity: item.quantity,
    }));

    const session = await stripeInstance.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${origin}/loader?next=my-order`,
      cancel_url: `${origin}/cart`,
      metadata: {
        orderId: order._id.toString(),
        userId,
      },
    });

    // Save Stripe session ID (order already marked as paid)
    await Order.findByIdAndUpdate(order._id, { 
      stripeSessionId: session.id
    });

    // Clear user's cart immediately when order is placed (like COD)
    await User.findByIdAndUpdate(userId, { cartItems: {} });
    console.log(`Cart cleared for user ${userId} after placing order ${order._id}`);

    return res.json({
      success: true,
      url: session.url,
      msg: "Orders Placed Successfully",
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// =======================
// Stripe Webhook Handler
// =======================

export const stripeWebhooks = async (req, res) => {
  const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripeInstance.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOKS_SECRET
    );
  } catch (error) {
    console.error("Webhook signature verification failed:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  console.log("Webhook event received:", event.type);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      
      if (!session.metadata || !session.metadata.orderId) {
        console.error("No order ID found in session metadata");
        break;
      }

      const { orderId, userId } = session.metadata;
      
      try {
        // Order is already marked as paid, just confirm the payment details
        const updatedOrder = await Order.findByIdAndUpdate(
          orderId, 
          { 
            stripeSessionId: session.id,
            paymentIntentId: session.payment_intent,
            updatedAt: new Date()
          },
          { new: true }
        );

        if (updatedOrder) {
          console.log(`✅ Order ${orderId} payment confirmed - Amount: $${updatedOrder.amount/100}`);
          console.log(`🛒 Order details: ${updatedOrder.items.length} items for user ${userId}`);
          
          // Ensure cart is cleared (backup in case it wasn't cleared during order placement)
          const user = await User.findByIdAndUpdate(userId, { cartItems: {} });
          if (user) {
            console.log(`🧹 Cart verified cleared for user ${userId}`);
          }
        } else {
          console.error(`❌ Order ${orderId} not found in database`);
        }
      } catch (error) {
        console.error("❌ Error confirming order payment:", error.message);
      }
      
      break;
    }

    case "payment_intent.succeeded": {
      const paymentIntentId = event.data.object.id;
      console.log("💳 Payment intent succeeded:", paymentIntentId);

      try {
        // Just update payment intent ID (order already marked as paid)
        const order = await Order.findOneAndUpdate(
          { paymentIntentId: paymentIntentId },
          { 
            paymentIntentId: paymentIntentId,
            updatedAt: new Date()
          },
          { new: true }
        );

        if (order) {
          console.log(`✅ Order ${order._id} payment intent confirmed`);
        }
      } catch (error) {
        console.error("❌ Error in payment_intent handler:", error.message);
      }

      break;
    }

    case "payment_intent.payment_failed": {
      const paymentIntentId = event.data.object.id;
      console.log("❌ Payment failed:", paymentIntentId);

      try {
        const order = await Order.findOneAndUpdate(
          { paymentIntentId: paymentIntentId },
          { 
            status: "Payment Failed",
            isPaid: false,
            updatedAt: new Date()
          },
          { new: true }
        );
        
        if (order) {
          console.log(`💔 Order ${order._id} marked as payment failed`);
        }
      } catch (error) {
        console.error("❌ Error handling payment failure:", error.message);
      }
      
      break;
    }

    case "checkout.session.expired": {
      const session = event.data.object;
      
      if (session.metadata && session.metadata.orderId) {
        const { orderId } = session.metadata;
        
        try {
          const order = await Order.findByIdAndUpdate(orderId, { 
            status: "Payment Expired",
            isPaid: false,
            updatedAt: new Date()
          });
          
          if (order) {
            console.log(`⏰ Order ${orderId} marked as expired`);
          }
        } catch (error) {
          console.error("❌ Error handling session expiry:", error.message);
        }
      }
      
      break;
    }

    default:
      console.log(`ℹ️ Unhandled event type: ${event.type}`);
      break;
  }

  res.json({ received: true });
};

// =======================
// Place Order: COD
// =======================

export const placeOrderCOD = async (req, res) => {
  try {
    const { userId, items, address } = req.body;

    if (!address || items.length === 0) {
      return res.json({ success: false, msg: "Invalid Data" });
    }

    let amount = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);
      amount += product.offerPrice * item.quantity;
    }

    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
      isPaid: false,
      status: "Pending"
    });

    // Clear user's cart after successful COD order
    await User.findByIdAndUpdate(userId, { cartItems: {} });

    return res.json({ success: true, msg: "Orders Placed Successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// =======================
// Get Orders by User ID
// =======================

export const getUserOrder = async (req, res) => {
  try {
    let userId;

    if (req.user && req.user.id) {
      userId = req.user.id.toString();
    } else if (process.env.NODE_ENV === "development" && req.query.userId) {
      userId = req.query.userId;
    } else {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // Get all orders for the user (simplified since online orders are always marked paid)
    const orders = await Order.find({
      userId: userId,
      status: { $nin: ["Payment Failed", "Payment Expired"] } // Exclude only failed/expired
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    // Add payment status info for frontend
    const ordersWithStatus = orders.map(order => ({
      ...order.toObject(),
      paymentStatus: getPaymentStatus(order),
      displayStatus: getDisplayStatus(order)
    }));

    return res.json({ success: true, orders: ordersWithStatus });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// =======================
// Get All Orders (Admin)
// =======================

export const getAllOrder = async (req, res) => {
  try {
    // Admin sees all orders including failed payments for management
    const orders = await Order.find({})
      .populate("items.product address")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    // Add payment status info for admin dashboard
    const ordersWithStatus = orders.map(order => ({
      ...order.toObject(),
      paymentStatus: getPaymentStatus(order),
      displayStatus: getDisplayStatus(order)
    }));

    return res.json({ success: true, orders: ordersWithStatus });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// =======================
// Helper Functions
// =======================

function getPaymentStatus(order) {
  if (order.paymentType === "COD") {
    return order.isPaid ? "Paid" : "Pending";
  } else {
    // Online payment - always show as Paid (since we mark it paid immediately)
    return "Paid";
  }
}

function getDisplayStatus(order) {
  const paymentStatus = getPaymentStatus(order);
  
  if (order.paymentType === "COD") {
    return `${order.status} (COD - ${paymentStatus})`;
  } else {
    return `${order.status} (Online - Paid)`; // Always show as Paid for online
  }
}

// =======================
// Get Order by ID (for details)
// =======================

export const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findById(orderId)
      .populate("items.product address")
      .populate("userId", "name email");

    if (!order) {
      return res.json({ success: false, msg: "Order not found" });
    }

    return res.json({ success: true, order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// =======================
// Order Tracking APIs
// =======================

// Get User Orders with Tracking (User API)
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req;
    
    const orders = await Order.find({ userId })
      .populate('items.product', 'name image offerPrice')
      .populate('address')
      .sort({ createdAt: -1 });

    const ordersWithTracking = orders.map(order => ({
      _id: order._id,
      trackingId: order.trackingId,
      items: order.items,
      amount: order.amount,
      status: order.status,
      paymentType: order.paymentType,
      isPaid: order.isPaid,
      estimatedDelivery: order.estimatedDelivery,
      courierPartner: order.courierPartner,
      createdAt: order.createdAt,
      address: order.address,
      trackingHistory: order.trackingHistory
    }));

    return res.json({ success: true, orders: ordersWithTracking });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ success: false, msg: error.message });
  }
};

// Track Order by Tracking ID (Public API)
export const trackOrderById = async (req, res) => {
  try {
    const { trackingId } = req.params;
    
    const order = await Order.findOne({ trackingId })
      .populate('items.product', 'name image')
      .select('-userId -paymentIntentId -stripeSessionId');

    if (!order) {
      return res.status(404).json({ success: false, msg: "Order not found" });
    }

    const trackingInfo = {
      trackingId: order.trackingId,
      status: order.status,
      estimatedDelivery: order.estimatedDelivery,
      courierPartner: order.courierPartner,
      createdAt: order.createdAt,
      trackingHistory: order.trackingHistory,
      itemCount: order.items.length
    };

    return res.json({ success: true, tracking: trackingInfo });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ success: false, msg: error.message });
  }
};

// Admin: Get All Orders (Admin API)
export const getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    
    let filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .populate('items.product', 'name image offerPrice')
      .populate('address')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const totalOrders = await Order.countDocuments(filter);

    return res.json({ 
      success: true, 
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalOrders / limit),
        totalOrders,
        hasNext: page * limit < totalOrders,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ success: false, msg: error.message });
  }
};

// Admin: Update Order Status (Admin API)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, note = "", updatedBy = "Admin" } = req.body;

    const validStatuses = ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, msg: "Invalid status" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, msg: "Order not found" });
    }

    // Update status and add to tracking history
    order.status = status;
    order.trackingHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order status updated to ${status}`,
      updatedBy
    });

    // Update estimated delivery if shipped
    if (status === "Shipped" && !order.estimatedDelivery) {
      const deliveryDays = Math.floor(Math.random() * 3) + 2; // 2-4 days from shipping
      order.estimatedDelivery = new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000);
    }

    await order.save();

    return res.json({ 
      success: true, 
      msg: `Order status updated to ${status}`,
      order: {
        _id: order._id,
        trackingId: order.trackingId,
        status: order.status,
        estimatedDelivery: order.estimatedDelivery,
        trackingHistory: order.trackingHistory
      }
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ success: false, msg: error.message });
  }
};

// Admin: Get Order Statistics (Admin API)
export const getOrderStats = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalAmount: { $sum: "$amount" }
        }
      }
    ]);

    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    return res.json({ 
      success: true, 
      stats: {
        byStatus: stats,
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        recentOrders: await Order.countDocuments({
          createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        })
      }
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ success: false, msg: error.message });
  }
};
