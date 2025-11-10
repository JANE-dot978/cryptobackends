const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const cors = require("cors");

dotenv.config();  // Load environment variables from .env file
connectDB();      // Connect to MongoDB

const app = express();
app.use(cors());  // Allow frontend to connect
app.use(express.json());  // Parse JSON requests

// Test route
app.get("/", (req, res) => res.send("API is running..."));

// Auth routes
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
