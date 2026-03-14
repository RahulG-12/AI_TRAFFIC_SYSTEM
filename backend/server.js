require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const trafficRoutes = require("./routes/traffic");
const healthRoutes = require("./routes/health");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Routes
app.use("/api/traffic", trafficRoutes);
app.use("/api/health", healthRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    details: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`🚦 AI Traffic Intelligence Server running on port ${PORT}`);
  console.log(`📡 AWS Region: ${process.env.AWS_REGION || "us-east-1"}`);
});

module.exports = app;
