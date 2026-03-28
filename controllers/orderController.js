const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Food = require("../models/Food");   // ← এটা অবশ্যই আছে কিনা চেক করো
const mongoose = require("mongoose");

// ==================== PLACE ORDER (with Image Support) ====================
exports.placeOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const { 
      userId, 
      items,           
      totalPrice, 
      paymentMethod,   
      transactionId   
    } = req.body;

    if (!userId || !items || items.length === 0 || !totalPrice) {
      return res.status(400).json({ 
        success: false, 
        message: "Missing required fields" 
      });
    }

    // Food details নিয়ে orderItems তৈরি
    const orderItems = [];

    for (const item of items) {
      const food = await Food.findById(item.foodId).select("name price image");

      orderItems.push({
        foodId: item.foodId,
        quantity: item.quantity,
        name: food ? food.name : "Unknown Item",
        price: food ? food.price : 0,
        image: food ? (food.image || "") : ""
      });
    }

    const order = new Order({
      userId,
      items: orderItems,
      totalPrice,
      paymentMethod: paymentMethod || "COD",
      paymentStatus: "Paid",
      transactionId: transactionId || null,
      status: "Pending"
    });

    await order.save({ session });

    await Cart.deleteMany({ userId }, { session });

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order
    });

  } catch (error) {
    await session.abortTransaction();
    console.error("Place Order Error:", error);
    res.status(500).json({ 
      success: false,
      message: "Failed to place order",
      error: error.message 
    });
  } finally {
    session.endSession();
  }
};

// GET USER ORDERS
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET ALL ORDERS (ADMIN)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }        // এখানে warning আসছে, পরে ঠিক করব
    );

    res.json({ success: true, message: "Order status updated", data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// UPDATE PAYMENT STATUS
exports.updatePaymentStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: "Paid" },
      { new: true }
    );

    res.json({ success: true, message: "Payment status updated", data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};