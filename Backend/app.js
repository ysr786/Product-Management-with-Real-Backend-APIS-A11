const express = require("express");

const cors = require("cors"); // 1. Import cors
const productRoutes = require("./Crud apis/src/routes/productRoutes");
const connectDB = require("./Crud apis/src/config/db");
const mongoose = require("./Crud apis/src/model/product");
require("dotenv").config();
const app = express();
connectDB();
// Middleware
app.use(cors()); // 2. Enable CORS for all origins
app.use(express.json());

// Routes
app.use("/products", productRoutes);

// Server
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
