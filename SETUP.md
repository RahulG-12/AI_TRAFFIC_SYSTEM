# 📦 Setup & Deployment Guide

## Local Development Setup

### Step 1: AWS Prerequisites

1. **Create an AWS account** (or use existing)

2. **Enable Amazon Bedrock model access:**
   - Go to AWS Console → Amazon Bedrock → Model Access
   - Click "Manage model access"
   - Enable: `Amazon Nova Pro` and `Amazon Nova Micro`
   - Wait for approval (usually instant for Nova)

3. **Create IAM credentials:**
   ```
   AWS Console → IAM → Users → Create User
   Attach policy: AmazonBedrockFullAccess
   Create Access Key → Copy Key ID and Secret
   ```

### Step 2: Backend Setup

```bash
cd ai-traffic-intelligence/backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your credentials
nano .env
```

Your `.env` should look like:
```
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1
PORT=3001
FRONTEND_URL=http://localhost:3000
```

```bash
# Start backend (development mode with auto-restart)
npm run dev

# You should see:
# 🚦 AI Traffic Intelligence Server running on port 3001
# 📡 AWS Region: us-east-1
```

Test the backend:
```bash
curl http://localhost:3001/api/health
# Should return: {"status":"healthy",...}
```

### Step 3: Frontend Setup

```bash
cd ai-traffic-intelligence/frontend

# Install dependencies
npm install

# Start development server
npm start
# Opens http://localhost:3000 automatically
```

---

## Production Deployment

### Option A: Docker Compose (Easiest)

Create `docker-compose.yml` in root:

```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
      - AWS_REGION=us-east-1
      - FRONTEND_URL=http://localhost

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

Create `backend/Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
```

Create `frontend/Dockerfile`:
```dockerfile
FROM node:18 as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
```

Run:
```bash
docker-compose up --build
```

### Option B: AWS App Runner + S3/CloudFront

**Backend (App Runner):**
1. Push backend to ECR
2. Create App Runner service from ECR image
3. Set environment variables in App Runner console
4. Note the App Runner URL

**Frontend (S3 + CloudFront):**
```bash
cd frontend
npm run build

# Create S3 bucket and enable static hosting
aws s3 mb s3://traffic-intelligence-frontend
aws s3 sync build/ s3://traffic-intelligence-frontend --delete
aws s3 website s3://traffic-intelligence-frontend --index-document index.html

# Update frontend API calls to use App Runner URL
# REACT_APP_API_URL=https://your-app-runner-url.aws.amazon.com
```

### Option C: EC2 (Quick Hackathon Deploy)

```bash
# SSH into EC2 instance (Amazon Linux 2)
sudo yum install -y nodejs npm git

git clone <your-repo>
cd ai-traffic-intelligence

# Backend
cd backend
npm install
echo "AWS_ACCESS_KEY_ID=..." > .env
# Add all env vars...
npm start &  # or use pm2

# Frontend build
cd ../frontend
npm install
npm run build
# Serve with serve or nginx
npx serve -s build -l 3000 &
```

---

## Verification Checklist

- [ ] Backend health check responds: `curl localhost:3001/api/health`
- [ ] Frontend loads at `localhost:3000`
- [ ] Image upload drag-and-drop works
- [ ] Analysis returns results (requires valid AWS creds + Nova access)
- [ ] Strategy Q&A streams responses
- [ ] Congestion gauge animates on results

---

## Troubleshooting

**"AccessDeniedException":**
- Ensure Nova models are enabled in Bedrock Model Access
- Check IAM policy includes Bedrock permissions
- Verify AWS_REGION matches where you enabled models (use `us-east-1`)

**"ThrottlingException":**
- Nova has per-minute rate limits during beta
- Wait 30 seconds and retry

**Frontend can't reach backend:**
- Check `proxy` in `frontend/package.json` points to `http://localhost:3001`
- Ensure both servers are running
- Check CORS settings in backend `.env`

**Image analysis returns parse error:**
- Increase `max_tokens` in bedrockService.js (try 4096)
- Check that image is under 10MB
- Ensure image type is JPEG, PNG, or WebP
