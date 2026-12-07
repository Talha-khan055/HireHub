
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

import protect from "./middleware/authMiddleware.js";
import authorize from "./middleware/roleMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and basic middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "HireHub API is running!",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Job routes
app.use("/api/jobs", jobRoutes);

// Application routes
app.use("/api/applications", applicationRoutes);

// Protected route - all logged-in users
app.get("/api/auth/me", protect, (req, res) => {
  res.json({
    success: true,
    message: "You are authorized!",
    user: req.user,
  });
});

// Employer-only dashboard
app.get(
  "/api/employer/dashboard",
  protect,
  authorize("employer"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Employer Dashboard!",
      user: req.user,
    });
  }
);

// Admin-only dashboard
app.get(
  "/api/admin/dashboard",
  protect,
  authorize("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Admin Dashboard!",
      user: req.user,
    });
  }
);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`HireHub server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
