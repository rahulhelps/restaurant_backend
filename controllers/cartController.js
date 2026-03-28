const Cart = require("../models/Cart");


// // ADD TO CART
// exports.addToCart = async (req, res) => {

//   try {

//     const { userId, foodId, quantity } = req.body;

//     const cartItem = new Cart({
//       userId,
//       foodId,
//       quantity
//     });

//     await cartItem.save();

//     res.json({
//       message: "Item added to cart",
//       data: cartItem
//     });

//   } catch (error) {

//     res.status(500).json({ error: error.message });

//   }

// };


// // GET USER CART

// // GET USER CART - Now supports userId from query param
// exports.getCart = async (req, res) => {
//   try {
//     const userId = req.query.userId || req.user?.id;   // query param থাকলে সেটা নেবে, না থাকলে auth থেকে নেবে

//     if (!userId) {
//       return res.status(400).json({ error: "userId is required" });
//     }

//     const cartItems = await Cart.find({ userId })
//       .populate("foodId");

//     let totalPrice = 0;
//     cartItems.forEach(item => {
//       totalPrice += item.foodId.price * item.quantity;
//     });

//     res.json({
//       items: cartItems,
//       totalPrice: totalPrice
//     });

//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };



// ADD TO CART (এটা আগের মতোই রাখো, শুধু ছোট পরিবর্তন)
exports.addToCart = async (req, res) => {
  try {
    const { userId, foodId, quantity = 1 } = req.body;

    // Optional: একই আইটেম থাকলে quantity update করতে পারো (ভালো practice)
    let cartItem = await Cart.findOne({ userId, foodId });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = new Cart({ userId, foodId, quantity });
      await cartItem.save();
    }

    res.json({
      success: true,
      message: "Item added to cart",
      data: cartItem
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== GET USER CART (সবচেয়ে গুরুত্বপূর্ণ) ====================
exports.getCart = async (req, res) => {
  try {
    const userId = req.query.userId || req.user?.id;

    if (!userId) {
      return res.status(400).json({ success: false, error: "userId is required" });
    }

    const cartItems = await Cart.find({ userId })
      .populate({
        path: "foodId",
        select: "name price image description"   // শুধু যা দরকার তা নাও (image যোগ করা হয়েছে)
      });

    // Total price calculate
    let totalPrice = 0;
    const formattedItems = cartItems.map(item => {
      const food = item.foodId;
      totalPrice += (food?.price || 0) * item.quantity;

      return {
        _id: item._id,
        foodId: food?._id,
        name: food?.name || "Unknown Item",
        price: food?.price || 0,
        image: food?.image || "",                    // ← এখানে image আসবে
        description: food?.description || "",
        quantity: item.quantity,
        // আরও ফিল্ড চাইলে যোগ করতে পারো
      };
    });

    res.json({
      success: true,
      items: formattedItems,
      totalPrice: totalPrice
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};


// REMOVE CART ITEM
exports.removeCartItem = async (req, res) => {

  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Cart item removed"
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};

// UPDATE CART QUANTITY

exports.updateCartQuantity = async (req, res) => {

 try {

  const cart = await Cart.findByIdAndUpdate(
   req.params.id,
   { quantity: req.body.quantity },
   { new: true }
  );

  res.json({
   message: "Cart quantity updated",
   data: cart
  });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};