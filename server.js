const express = require("express");
const cors = require("cors");
require("dotenv").config();
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();
const limiter = rateLimit({
 windowMs: 15 * 60 * 1000,
 max: 100
});
app.use(limiter);

app.use(cors());
app.use(express.json());
app.use(helmet());


connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Restaurant API Running...");
});

const PORT = 2000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});