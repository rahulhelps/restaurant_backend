const express = require("express");
const router = express.Router();


const {
    addFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood,
    getFoodsByCategory
} = require("../controllers/foodController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");





router.post("/add",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    addFood
);

router.get("/", getFoods);

router.get("/category/:category", getFoodsByCategory);

router.get("/:id", getFoodById);

router.patch("/:id", authMiddleware, adminMiddleware, updateFood);

router.delete("/:id", authMiddleware, adminMiddleware, deleteFood);




module.exports = router;