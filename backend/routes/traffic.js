const express = require("express");
const multer = require("multer");
const trafficAnalysisService = require("../services/trafficAnalysisService");

const router = express.Router();

// Configure multer for memory storage (no disk writes)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error("Invalid file type. Only JPEG, PNG, WebP, and GIF allowed."),
        false
      );
    }
  },
});

/**
 * POST /api/traffic/analyze
 * Analyze a traffic image using Amazon Nova multimodal AI
 */
router.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    console.log(
      `📸 Analyzing traffic image: ${req.file.originalname} (${req.file.size} bytes)`
    );

    const analysis = await trafficAnalysisService.analyzeImage(
      req.file.buffer,
      req.file.mimetype
    );

    res.json({
      success: true,
      analysis,
      image_info: {
        filename: req.file.originalname,
        size_bytes: req.file.size,
        mime_type: req.file.mimetype,
      },
    });
  } catch (error) {
    console.error("Analysis error:", error.message);
    res.status(500).json({
      success: false,
      error: error.message || "Analysis failed",
    });
  }
});

/**
 * POST /api/traffic/analyze-base64
 * Analyze traffic image from base64 data (for frontend preview)
 */
router.post("/analyze-base64", async (req, res) => {
  try {
    const { imageData, mimeType } = req.body;

    if (!imageData || !mimeType) {
      return res
        .status(400)
        .json({ error: "imageData and mimeType are required" });
    }

    // Strip data URL prefix if present
    const base64Data = imageData.replace(/^data:image\/[a-z]+;base64,/, "");
    const imageBuffer = Buffer.from(base64Data, "base64");

    console.log(`📸 Analyzing base64 traffic image (${imageBuffer.length} bytes)`);

    const analysis = await trafficAnalysisService.analyzeImage(
      imageBuffer,
      mimeType
    );

    res.json({ success: true, analysis });
  } catch (error) {
    console.error("Base64 analysis error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/traffic/strategy
 * Generate traffic optimization strategy
 */
router.post("/strategy", async (req, res) => {
  try {
    const { analysisData, question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const result = await trafficAnalysisService.generateStrategy(
      analysisData,
      question
    );

    res.json({ success: true, result });
  } catch (error) {
    console.error("Strategy generation error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/traffic/strategy/stream
 * Stream traffic strategy generation (Server-Sent Events)
 */
router.post("/strategy/stream", async (req, res) => {
  const { analysisData, question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    for await (const chunk of trafficAnalysisService.streamStrategy(
      analysisData,
      question
    )) {
      res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    }
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
    res.end();
  }
});

module.exports = router;
