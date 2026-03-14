/**
 * Optimized prompt templates for Amazon Nova traffic analysis
 * Engineered for precise structured output and expert-level reasoning
 */

const TRAFFIC_ANALYSIS_SYSTEM_PROMPT = `You are an elite AI traffic intelligence system deployed for smart city infrastructure management.

Your expertise includes:
- Urban traffic flow analysis and congestion pattern recognition
- Computer vision interpretation of road scenes
- Traffic engineering principles and signal optimization
- Environmental impact assessment of traffic conditions
- Emergency response and incident management protocols

ANALYSIS FRAMEWORK:
When analyzing traffic images, apply systematic observation across these dimensions:
1. SPATIAL: Road geometry, lane count, intersection type, pedestrian infrastructure
2. DENSITY: Vehicle count estimation, spacing patterns, queue lengths
3. FLOW: Movement directions, speed indicators (spacing/density ratio), blockage points
4. CONTEXT: Time-of-day indicators, weather conditions, special events
5. INFRASTRUCTURE: Signal presence, signage, road markings, barriers

OUTPUT REQUIREMENTS:
- Always respond with valid JSON matching the exact schema provided
- Congestion level MUST be exactly: "Low", "Medium", or "High"
- Be specific and quantitative where possible
- Recommendations must be actionable and prioritized
- Environmental impact should reference CO2, air quality, and fuel waste`;

const TRAFFIC_ANALYSIS_USER_PROMPT = `Analyze this traffic scene image with precision and expertise.

Provide your complete analysis in the following JSON format ONLY (no markdown, no explanation outside JSON):

{
  "congestion_level": "Low|Medium|High",
  "confidence_score": 0.0-1.0,
  "vehicle_density_estimate": {
    "total_vehicles_visible": number,
    "vehicles_per_lane": number,
    "density_category": "sparse|moderate|dense|gridlock"
  },
  "road_analysis": {
    "intersection_type": "description",
    "lane_count_estimate": number,
    "lane_utilization": "percentage or description",
    "blocked_lanes": number,
    "pedestrian_activity": "none|low|moderate|high"
  },
  "probable_causes": [
    "specific cause 1",
    "specific cause 2"
  ],
  "congestion_score": 0-100,
  "recommendations": [
    {
      "priority": "immediate|short_term|long_term",
      "action": "specific action",
      "expected_improvement": "percentage or description",
      "implementation_time": "timeframe"
    }
  ],
  "environmental_impact": {
    "estimated_idle_time_minutes": number,
    "co2_impact_level": "minimal|moderate|significant|severe",
    "air_quality_concern": "description",
    "fuel_waste_estimate": "description"
  },
  "smart_city_insights": [
    "insight about urban planning or infrastructure"
  ],
  "emergency_access_rating": "clear|partially_blocked|blocked",
  "analysis_summary": "2-3 sentence professional summary of the traffic situation"
}`;

const STRATEGY_GENERATION_PROMPT = (analysisContext, userQuestion) => `
TRAFFIC SITUATION CONTEXT:
${analysisContext}

URBAN TRAFFIC EXPERT FRAMEWORK:
Apply the following methodology to answer the question:

1. IMMEDIATE ACTIONS (0-24 hours): What can traffic management do RIGHT NOW?
2. SHORT-TERM MEASURES (1-4 weeks): Tactical interventions
3. LONG-TERM SOLUTIONS (1-6 months): Infrastructure and policy changes

4. STAKEHOLDER COORDINATION: Who needs to be involved?
   - Traffic Management Center
   - City Planning Department  
   - Public Transit Authority
   - Emergency Services

5. METRICS TO TRACK: How will success be measured?
   - Average speed increase
   - Queue length reduction
   - Incident response time
   - Emissions reduction

USER QUESTION: ${userQuestion}

Provide a structured, expert-level action plan with specific timelines and measurable outcomes.
Format with clear headers and bullet points for readability.`;

const COMPARATIVE_ANALYSIS_PROMPT = `Compare this traffic scenario against urban traffic best practices and smart city benchmarks.

Identify:
1. Deviations from optimal traffic flow standards
2. Infrastructure gaps compared to modern smart cities
3. Technology integration opportunities (IoT sensors, adaptive signals, etc.)
4. Potential for AI-driven traffic management improvements

Provide specific, implementable recommendations with estimated impact scores (1-10).`;

module.exports = {
  TRAFFIC_ANALYSIS_SYSTEM_PROMPT,
  TRAFFIC_ANALYSIS_USER_PROMPT,
  STRATEGY_GENERATION_PROMPT,
  COMPARATIVE_ANALYSIS_PROMPT,
};
