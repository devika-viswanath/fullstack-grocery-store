import express from 'express';
import authUser from '../middleware/authUser.js';
import { 
  placeOrderCOD, 
  placeOrderStripe,
  getUserOrders,
  trackOrderById,
  getAllOrders,
  updateOrderStatus,
  getOrderStats
} from '../controllers/orderController.js';
import { getAllOrder, getUserOrder, getOrderById } from '../controllers/orderController.js';
import authSeller from '../middleware/authSeller.js';
const orderRouter = express.Router();

// Order placement routes
orderRouter.post("/cod", authUser, placeOrderCOD);
orderRouter.post("/stripe", authUser, placeOrderStripe); 

// User order tracking routes
orderRouter.get("/my-orders", authUser, getUserOrders);
orderRouter.get("/track/:trackingId", trackOrderById); // Public route for tracking

// Admin/Seller order management routes
orderRouter.get("/admin/all", authSeller, getAllOrders);
orderRouter.get("/admin/stats", authSeller, getOrderStats);
orderRouter.put("/admin/:orderId/status", authSeller, updateOrderStatus);

// Legacy routes (keep for backward compatibility)
orderRouter.get("/user", authUser, getUserOrder);
orderRouter.get("/seller", authSeller, getAllOrder);
orderRouter.get("/:orderId", authSeller, getOrderById);
orderRouter.put("/status", authSeller, updateOrderStatus);

export default orderRouter;