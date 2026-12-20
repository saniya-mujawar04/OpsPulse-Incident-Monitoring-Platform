import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

app.use(express.json());

// Health Check
app.get("/api/v1/health", (req, res) => {
  res.json({
    success: true,
    message: "OpsPulse API is running",
  });
});

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

// Service Routes
app.use("/api/v1/services", serviceRoutes);

export default app;