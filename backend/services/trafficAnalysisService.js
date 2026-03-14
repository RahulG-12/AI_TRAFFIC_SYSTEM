const bedrockService = require("./bedrockService");
const {
  TRAFFIC_ANALYSIS_SYSTEM_PROMPT,
  TRAFFIC_ANALYSIS_USER_PROMPT,
  STRATEGY_GENERATION_PROMPT,
} = require("../prompts/trafficPrompts");

class TrafficAnalysisService {
  /**
   * Full multimodal traffic image analysis
   */
  async analyzeImage(imageBuffer, mimeType) {
    const base64Image = imageBuffer.toString("base64");

    const rawResponse = await bedrockService.analyzeTrafficImage(
      base64Image,
      mimeType,
      TRAFFIC_ANALYSIS_SYSTEM_PROMPT,
      TRAFFIC_ANALYSIS_USER_PROMPT
    );

    return this._parseAndEnrichAnalysis(rawResponse);
  }

  /**
   * Generate targeted strategy for a traffic scenario
   */
  async generateStrategy(analysisData, question) {
    const contextSummary = this._buildContextSummary(analysisData);
    const prompt = STRATEGY_GENERATION_PROMPT(contextSummary, question);

    const strategy = await bedrockService.generateTrafficStrategy(
      contextSummary,
      question
    );

    return {
      question,
      strategy,
      generated_at: new Date().toISOString(),
      context_used: contextSummary,
    };
  }

  /**
   * Stream strategy generation for real-time response
   */
  async *streamStrategy(analysisData, question) {
    const contextSummary = this._buildContextSummary(analysisData);
    yield* bedrockService.streamTrafficStrategy(contextSummary, question);
  }

  /**
   * Parse Nova's JSON response and add computed fields
   */
  _parseAndEnrichAnalysis(rawResponse) {
    let analysis;

    // Extract JSON from response (Nova sometimes adds commentary)
    const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not parse structured analysis from AI response");
    }

    try {
      analysis = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      throw new Error(`JSON parsing failed: ${parseError.message}`);
    }

    // Enrich with computed metadata
    analysis.metadata = {
      analyzed_at: new Date().toISOString(),
      model_used: "amazon.nova-pro-v1:0",
      analysis_version: "1.0",
      congestion_color: this._getCongestionColor(analysis.congestion_level),
      severity_badge: this._getSeverityBadge(analysis.congestion_score),
      estimated_delay_minutes: this._estimateDelay(analysis.congestion_level),
      carbon_footprint_rating: this._getCarbonRating(
        analysis.environmental_impact?.co2_impact_level
      ),
    };

    return analysis;
  }

  _buildContextSummary(analysisData) {
    if (!analysisData) return "No prior analysis available.";

    return `
Traffic Analysis Summary:
- Congestion Level: ${analysisData.congestion_level || "Unknown"} (Score: ${analysisData.congestion_score || "N/A"}/100)
- Vehicle Density: ${analysisData.vehicle_density_estimate?.density_category || "Unknown"} with ~${analysisData.vehicle_density_estimate?.total_vehicles_visible || "Unknown"} vehicles
- Road Type: ${analysisData.road_analysis?.intersection_type || "Unknown"}, ${analysisData.road_analysis?.lane_count_estimate || "Unknown"} lanes
- Primary Causes: ${(analysisData.probable_causes || []).join(", ")}
- Environmental Impact: ${analysisData.environmental_impact?.co2_impact_level || "Unknown"} CO2 impact
- Emergency Access: ${analysisData.emergency_access_rating || "Unknown"}
- Summary: ${analysisData.analysis_summary || "No summary available"}
    `.trim();
  }

  _getCongestionColor(level) {
    const colors = {
      Low: "#10b981",
      Medium: "#f59e0b",
      High: "#ef4444",
    };
    return colors[level] || "#6b7280";
  }

  _getSeverityBadge(score) {
    if (score >= 80) return "CRITICAL";
    if (score >= 60) return "SEVERE";
    if (score >= 40) return "MODERATE";
    if (score >= 20) return "LIGHT";
    return "CLEAR";
  }

  _estimateDelay(level) {
    const delays = { Low: 5, Medium: 20, High: 45 };
    return delays[level] || 0;
  }

  _getCarbonRating(impactLevel) {
    const ratings = {
      minimal: "A",
      moderate: "B",
      significant: "C",
      severe: "D",
    };
    return ratings[impactLevel] || "Unknown";
  }
}

module.exports = new TrafficAnalysisService();
