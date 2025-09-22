# 🐳 Docker Deployment Guide

This guide explains how to containerize and deploy your personal website using Docker.

## 📁 Files Overview

### Core Docker Files
- **`Dockerfile`** - Multi-stage build for optimized production image
- **`.dockerignore`** - Excludes unnecessary files from Docker context
- **`docker-compose.yml`** - Orchestrates containers for dev/prod environments
- **`docker-deploy.sh`** - Automated deployment script

### Configuration Updates
- **`next.config.js`** - Added `output: 'standalone'` for Docker optimization
- **`.gitignore`** - Comprehensive ignore patterns for Node.js/Next.js projects

## 🚀 Quick Start

### Option 1: Using Docker Compose (Recommended)

```bash
# Production deployment
docker-compose --profile prod up -d

# Development deployment  
docker-compose --profile dev up -d
```

### Option 2: Using Deployment Script

```bash
# Production (default)
./docker-deploy.sh

# Development
./docker-deploy.sh --dev

# Build only (no run)
./docker-deploy.sh --build-only

# Build without cache
./docker-deploy.sh --no-cache
```

### Option 3: Manual Docker Commands

```bash
# Build the image
docker build -t personal-site .

# Run the container
docker run -p 3000:3000 personal-site
```

## 🏗️ Docker Architecture

### Multi-Stage Build Process

1. **`base`** - Node.js 20 Alpine base image
2. **`deps`** - Install production dependencies only
3. **`builder`** - Build the Next.js application
4. **`runner`** - Final production image with minimal size

### Image Optimization Features

- **Multi-stage build** reduces final image size by ~70%
- **Alpine Linux** base for minimal footprint
- **Non-root user** for security
- **Standalone output** eliminates need for node_modules in production
- **Layer caching** optimizes rebuild times

## 🔧 Configuration Options

### Environment Variables

```bash
# Required
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
HOSTNAME=0.0.0.0

# Optional
CUSTOM_VAR=value
```

### Docker Compose Profiles

- **`dev`** - Development with hot reload
- **`prod`** - Production optimized
- **`nginx`** - Includes Nginx reverse proxy

## 📊 Performance Benefits

### Build Optimization
- **Cached layers** speed up rebuilds
- **Dependency separation** minimizes layer invalidation
- **Production-only deps** reduce image size

### Runtime Optimization
- **Standalone output** eliminates Node.js overhead
- **Static asset optimization** via Next.js
- **Memory efficient** Alpine base image

## 🛠️ Development Workflow

### Local Development with Docker

```bash
# Start development server
docker-compose --profile dev up

# Watch logs
docker-compose --profile dev logs -f

# Stop containers
docker-compose --profile dev down
```

### Production Testing

```bash
# Build and test production locally
./docker-deploy.sh --prod

# Verify at http://localhost:3000
curl http://localhost:3000
```

## 🌐 Deployment Options

### 1. Cloud Container Services

**AWS ECS/Fargate:**
```bash
docker build -t personal-site .
docker tag personal-site:latest YOUR_ECR_REPO:latest
docker push YOUR_ECR_REPO:latest
```

**Google Cloud Run:**
```bash
gcloud builds submit --tag gcr.io/PROJECT/personal-site
gcloud run deploy --image gcr.io/PROJECT/personal-site
```

**Azure Container Instances:**
```bash
az acr build --registry myregistry --image personal-site .
az container create --resource-group myRG --name personal-site --image myregistry.azurecr.io/personal-site
```

### 2. VPS/Dedicated Servers

```bash
# On your server
git clone YOUR_REPO
cd personal-site
./docker-deploy.sh --prod
```

### 3. Kubernetes

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: personal-site
spec:
  replicas: 3
  selector:
    matchLabels:
      app: personal-site
  template:
    metadata:
      labels:
        app: personal-site
    spec:
      containers:
      - name: personal-site
        image: personal-site:latest
        ports:
        - containerPort: 3000
```

## 🔍 Troubleshooting

### Common Issues

**Build fails with "Cannot find module":**
```bash
# Clear cache and rebuild
docker-compose build --no-cache
```

**Permission errors:**
```bash
# Check file permissions
ls -la Dockerfile docker-deploy.sh
chmod +x docker-deploy.sh
```

**Image too large:**
```bash
# Check image size
docker images personal-site

# Analyze layers
docker history personal-site
```

### Debug Commands

```bash
# Enter running container
docker-compose exec personal-site sh

# View build output
docker-compose build --progress=plain

# Check container logs
docker-compose logs personal-site
```

## 📈 Monitoring

### Health Checks

Add to `docker-compose.yml`:
```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
  interval: 30s
  timeout: 10s
  retries: 3
```

### Resource Limits

```yaml
deploy:
  resources:
    limits:
      memory: 512M
      cpus: '0.5'
```

## 🔐 Security Best Practices

- ✅ **Non-root user** in production container
- ✅ **Minimal base image** (Alpine Linux)
- ✅ **No sensitive data** in image layers
- ✅ **Environment variables** for configuration
- ✅ **Read-only filesystem** where possible

## 📋 Next Steps

1. **Test locally** with `./docker-deploy.sh --dev`
2. **Customize** environment variables
3. **Choose deployment** platform
4. **Set up monitoring** and logging
5. **Configure CI/CD** pipeline

---

**Your Next.js 15 personal website is now Docker-ready! 🐳**

*For questions or issues, check the troubleshooting section or container logs.*