const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food",
        required: true
      },
      quantity: {
        type: Number,
        required: true
      },
      name: String,
      price: Number,
      image: String
    }
  ],

  totalPrice: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  },

  paymentMethod: {
    type: String,
    enum: ["COD", "Bkash", "Nagad", "Rocket", "ONLINE"],
    default: "COD"
  },

  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending"
  },

  transactionId: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);