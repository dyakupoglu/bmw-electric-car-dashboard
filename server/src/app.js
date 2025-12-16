require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDatabase = require("./database/connection");
const electricCarRoutes = require("./routes/electricCarRoutes");

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/electric-cars", electricCarRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
