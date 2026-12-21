import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";

const app = express();

app.use(
  cors({
    origin: [/^http:\/\/localhost:\d+$/, process.env.CLIENT_URL].filter(Boolean),
  })
);

app.use(express.json());

app.get("/api/v1/health", (req, res) => {
  res.json({ success: true, message: "OpsPulse API is running" });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/services", serviceRoutes);

export default app;