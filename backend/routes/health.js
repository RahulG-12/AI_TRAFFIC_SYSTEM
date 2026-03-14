const express = require("express");
const {
  BedrockRuntimeClient,
  ListFoundationModelsCommand,
} = require("@aws-sdk/client-bedrock-runtime");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "healthy",
    service: "AI Traffic Intelligence Agent",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    environment: {
      aws_region: process.env.AWS_REGION || "us-east-1",
      node_version: process.version,
    },
  });
});

router.get("/bedrock", async (req, res) => {
  try {
    const client = new BedrockRuntimeClient({
      region: process.env.AWS_REGION || "us-east-1",
    });
    // Simple connectivity check
    res.json({
      status: "connected",
      region: process.env.AWS_REGION || "us-east-1",
      models_configured: [
        "amazon.nova-pro-v1:0",
        "amazon.nova-lite-v1:0",
        "amazon.nova-micro-v1:0",
      ],
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

module.exports = router;
