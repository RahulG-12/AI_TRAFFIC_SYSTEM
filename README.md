# 🚦 AI Traffic Intelligence Agent

> **Amazon Nova AI Hackathon Submission**  
> Multimodal urban traffic analysis powered by Amazon Bedrock + Amazon Nova

[![Amazon Bedrock](https://img.shields.io/badge/Amazon-Bedrock-orange?logo=amazonaws)](https://aws.amazon.com/bedrock/)
[![Amazon Nova](https://img.shields.io/badge/Amazon-Nova%20Pro-blue)](https://aws.amazon.com/bedrock/nova/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)](https://nodejs.org)

---

## 🎯 What It Does

The **AI Traffic Intelligence Agent** is a smart city decision-support tool that:

1. **Accepts any traffic/road intersection image** from users
2. **Sends it to Amazon Nova Pro** (multimodal) via Amazon Bedrock
3. **Returns a structured AI analysis** including:
   - Congestion level (Low / Medium / High) + score (0–100)
   - Vehicle density estimates
   - Root cause detection
   - Environmental impact scoring
   - Smart city optimization recommendations
4. **Lets users ask follow-up strategy questions** answered by Amazon Nova Micro via streaming SSE

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    FRONTEND                         │
│   React + Tailwind CSS (dark smart-city UI)         │
│                                                     │
│  ImageUpload → AnalysisDashboard → StrategyPanel    │
│  CongestionGauge  RecommendationsPanel  EnvPanel    │
└─────────────────────┬───────────────────────────────┘
                      │ HTTP / SSE
┌─────────────────────▼───────────────────────────────┐
│                    BACKEND                          │
│   Node.js + Express                                 │
│                                                     │
│  POST /api/traffic/analyze-base64                   │
│  POST /api/traffic/strategy/stream  (SSE)           │
│  GET  /api/health                                   │
└─────────────────────┬───────────────────────────────┘
                      │ AWS SDK v3
┌─────────────────────▼───────────────────────────────┐
│              AMAZON BEDROCK                         │
│                                                     │
│  amazon.nova-pro-v1:0   ← Image analysis            │
│  amazon.nova-micro-v1:0 ← Strategy generation       │
└─────────────────────────────────────────────────────┘
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- AWS Account with Bedrock access
- Amazon Nova models enabled in Bedrock Model Access

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ai-traffic-intelligence

# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### 2. Configure AWS Credentials

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1
```

### 3. Enable Bedrock Model Access

In AWS Console → Amazon Bedrock → Model Access → Enable:
- ✅ `amazon.nova-pro-v1:0`
- ✅ `amazon.nova-micro-v1:0`

### 4. Run the App

```bash
# Terminal 1: Start backend
cd backend && npm run dev

# Terminal 2: Start frontend
cd frontend && npm start
```

App opens at `http://localhost:3000`

---

## 📁 Project Structure

```
ai-traffic-intelligence/
├── backend/
│   ├── server.js                    # Express app entry point
│   ├── routes/
│   │   ├── traffic.js               # Traffic API routes
│   │   └── health.js                # Health check
│   ├── services/
│   │   ├── bedrockService.js        # Amazon Bedrock SDK integration
│   │   └── trafficAnalysisService.js # Analysis orchestration
│   ├── prompts/
│   │   └── trafficPrompts.js        # Engineered AI prompts
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                   # Root component + state
    │   ├── index.js
    │   ├── components/
    │   │   ├── Header.js            # App header with status
    │   │   ├── ImageUpload.js       # Drag-and-drop upload
    │   │   ├── AnalysisDashboard.js # Main results view
    │   │   ├── CongestionGauge.js   # Animated SVG gauge
    │   │   ├── RecommendationsPanel.js # Tabbed recommendations
    │   │   ├── EnvironmentPanel.js  # Eco impact display
    │   │   ├── StrategyPanel.js     # AI Q&A with streaming
    │   │   └── LoadingOverlay.js    # Animated analysis steps
    │   └── styles/
    │       └── App.css              # Design system
    └── package.json
```

---

## 🤖 Amazon Nova Integration

### Model Usage

| Model | Use Case | Why |
|-------|----------|-----|
| `amazon.nova-pro-v1:0` | Traffic image analysis | Multimodal vision + strongest reasoning |
| `amazon.nova-micro-v1:0` | Strategy Q&A | Fast text generation, cost-efficient |

### Prompt Engineering

The system uses a **structured output prompt** that forces Nova to return valid JSON:

```json
{
  "congestion_level": "High",
  "confidence_score": 0.87,
  "vehicle_density_estimate": { ... },
  "road_analysis": { ... },
  "probable_causes": ["signal timing imbalance", "..."],
  "congestion_score": 78,
  "recommendations": [{ "priority": "immediate", "action": "..." }],
  "environmental_impact": { ... },
  "smart_city_insights": ["..."],
  "analysis_summary": "..."
}
```

### Streaming Strategy Responses

The strategy generator uses **Server-Sent Events (SSE)** for real-time streaming from Nova Micro, creating a compelling live-typing effect in the UI.

---

## 🌍 Impact & Use Cases

| Stakeholder | Benefit |
|-------------|---------|
| City Traffic Management | Real-time congestion insights without expensive sensor networks |
| Urban Planners | AI-powered infrastructure recommendations |
| Emergency Services | Automated road blockage detection |
| Environmental Agencies | Traffic-linked CO2 and air quality monitoring |
| Commuters | Faster incident detection and rerouting |

---

## 🚀 Deployment

### Docker (Recommended)

```bash
# Build and run backend
cd backend
docker build -t traffic-backend .
docker run -p 3001:3001 --env-file .env traffic-backend

# Build frontend
cd frontend
npm run build
# Serve build/ with nginx or any static server
```

### AWS Deployment

1. **Backend**: Deploy to AWS App Runner or ECS Fargate
2. **Frontend**: Deploy `build/` to S3 + CloudFront
3. **IAM**: Attach `AmazonBedrockFullAccess` policy to service role

---

## 📄 API Reference

### POST /api/traffic/analyze-base64
Analyze a traffic image.

**Request:**
```json
{ "imageData": "data:image/jpeg;base64,...", "mimeType": "image/jpeg" }
```

**Response:**
```json
{ "success": true, "analysis": { "congestion_level": "High", ... } }
```

### POST /api/traffic/strategy/stream
Stream traffic optimization strategy (SSE).

**Request:**
```json
{ "analysisData": { ... }, "question": "How to reduce congestion at peak hours?" }
```

**Response:** `text/event-stream` with `data: {"text": "chunk"}` events.

---

## 🏆 Hackathon Highlights

- **Multimodal AI**: First-class use of Amazon Nova Pro's vision capabilities
- **Streaming UX**: Real-time Nova Micro response streaming via SSE
- **Structured Outputs**: Prompt-engineered JSON responses for reliable parsing
- **Smart City Dashboard**: Professional data visualization with congestion gauge
- **Environmental Angle**: CO2 and air quality impact integrated into analysis

---

*Built for the Amazon Nova AI Hackathon · Powered by Amazon Bedrock*
