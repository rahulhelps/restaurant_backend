const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
 addToCart,
 getCart,
 removeCartItem,
 updateCartQuantity
} = require("../controllers/cartController");


router.post("/add", addToCart);

router.get("/", auth, getCart);

router.delete("/:id", removeCartItem);

router.patch("/update/:id", updateCartQuantity);


module.exports = router;