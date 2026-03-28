const express = require("express");
const router = express.Router();

const {
  addCategory,
  getCategories
} = require("../controllers/categoryController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


router.post("/add", authMiddleware, adminMiddleware, addCategory);

router.get("/", getCategories);


module.exports = router;