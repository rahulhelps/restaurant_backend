const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  updatePaymentStatus
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Order Routes
router.post("/place", authMiddleware, placeOrder);                    // Place new order

router.get("/user/:userId", authMiddleware, getUserOrders);           // User's all orders

router.get("/", authMiddleware, adminMiddleware, getAllOrders);       // Admin - all orders

router.patch("/:id/status", authMiddleware, adminMiddleware, updateOrderStatus);

router.patch("/:id/payment", authMiddleware, updatePaymentStatus);    // Update payment status after success

module.exports = router;