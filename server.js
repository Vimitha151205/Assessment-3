const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const productRoutes = require("./controllers/productController");

const app = express();
app.use(express.json());

connectDB();

app.use("/products", productRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
