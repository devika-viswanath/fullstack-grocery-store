import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true, ref: "user" },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "product" }, 
      quantity: { type: Number, required: true, min: 1 },
    },
  ],
  amount: { type: Number, required: true, min: 0 },
  address: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "address" }, 
  status: { 
    type: String, 
    default: "Pending",
    enum: [
      "Pending",
      "Processing", 
      "Shipped", 
      "Out for Delivery", 
      "Delivered",
      "Cancelled"
    ]
  },
  paymentType: { 
    type: String, 
    required: true,
    enum: ["COD", "Online"]
  },
  isPaid: { 
    type: Boolean, 
    default: function() {
      // COD orders are not paid initially, Online orders depend on webhook
      return false;
    }
  },
  trackingId: {
    type: String,
    unique: true
    // removed required: true since it's auto-generated
  },
  trackingHistory: [{
    status: {
      type: String,
      required: true,
      enum: ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"]
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    note: {
      type: String,
      default: ""
    },
    updatedBy: {
      type: String,
      default: "System"
    }
  }],
  estimatedDelivery: {
    type: Date
  },
  courierPartner: {
    type: String,
    default: "GroceryExpress",
    enum: ["GroceryExpress", "FastDelivery", "QuickShip"]
  },
  stripeSessionId: { type: String },
  paymentIntentId: { type: String },
}, { timestamps: true });

// Index for efficient queries
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ trackingId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentType: 1, isPaid: 1 });

// Generate tracking ID before saving
orderSchema.pre('save', function(next) {
  if (this.isNew && !this.trackingId) {
    // Generate tracking ID: GE + timestamp + random 4 digits
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 9000) + 1000;
    this.trackingId = `GE${timestamp}${random}`;
    
    // Set estimated delivery (3-7 days from now)
    const deliveryDays = Math.floor(Math.random() * 5) + 3; // 3-7 days
    this.estimatedDelivery = new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000);
    
    // Initialize tracking history
    this.trackingHistory = [{
      status: this.status,
      timestamp: new Date(),
      note: "Order has been placed successfully",
      updatedBy: "System"
    }];
  }
  next();
});

const Order = mongoose.models.order || mongoose.model("order", orderSchema);
export default Order;
