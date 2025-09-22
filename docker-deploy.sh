#!/bin/bash

# Personal Website Docker Deployment Script

set -e

echo "🐳 Building and deploying Personal Website with Docker..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default values
ENVIRONMENT="production"
BUILD_ARGS=""
COMPOSE_PROFILE="prod"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --dev|--development)
      ENVIRONMENT="development"
      COMPOSE_PROFILE="dev"
      shift
      ;;
    --prod|--production)
      ENVIRONMENT="production" 
      COMPOSE_PROFILE="prod"
      shift
      ;;
    --build-only)
      BUILD_ONLY=true
      shift
      ;;
    --no-cache)
      BUILD_ARGS="--no-cache"
      shift
      ;;
    -h|--help)
      echo "Usage: $0 [OPTIONS]"
      echo ""
      echo "Options:"
      echo "  --dev, --development    Build for development"
      echo "  --prod, --production    Build for production (default)"
      echo "  --build-only           Only build, don't run"
      echo "  --no-cache             Build without using cache"
      echo "  -h, --help             Show this help message"
      exit 0
      ;;
    *)
      echo "Unknown option $1"
      exit 1
      ;;
  esac
done

echo -e "${BLUE}Environment: ${ENVIRONMENT}${NC}"
echo -e "${BLUE}Profile: ${COMPOSE_PROFILE}${NC}"

# Stop existing containers
echo -e "${YELLOW}🛑 Stopping existing containers...${NC}"
docker-compose --profile $COMPOSE_PROFILE down

# Build the image
echo -e "${YELLOW}🏗️  Building Docker image...${NC}"
if [ "$ENVIRONMENT" = "development" ]; then
    docker-compose --profile $COMPOSE_PROFILE build $BUILD_ARGS personal-site-dev
else
    docker-compose --profile $COMPOSE_PROFILE build $BUILD_ARGS personal-site
fi

# Check if build was successful
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Docker image built successfully!${NC}"
else
    echo -e "${RED}❌ Docker build failed!${NC}"
    exit 1
fi

# If build-only flag is set, exit here
if [ "$BUILD_ONLY" = true ]; then
    echo -e "${GREEN}🎉 Build completed! Use 'docker-compose --profile $COMPOSE_PROFILE up' to run.${NC}"
    exit 0
fi

# Run the container
echo -e "${YELLOW}🚀 Starting containers...${NC}"
docker-compose --profile $COMPOSE_PROFILE up -d

# Check if containers are running
sleep 3
if docker-compose --profile $COMPOSE_PROFILE ps | grep -q "Up"; then
    echo -e "${GREEN}✅ Containers started successfully!${NC}"
    echo ""
    echo -e "${GREEN}🌐 Your website is available at:${NC}"
    if [ "$ENVIRONMENT" = "development" ]; then
        echo -e "${BLUE}   Development: http://localhost:3000${NC}"
    else
        echo -e "${BLUE}   Production: http://localhost:3000${NC}"
    fi
    echo ""
    echo -e "${YELLOW}📝 Useful commands:${NC}"
    echo -e "   View logs: ${BLUE}docker-compose --profile $COMPOSE_PROFILE logs -f${NC}"
    echo -e "   Stop: ${BLUE}docker-compose --profile $COMPOSE_PROFILE down${NC}"
    echo -e "   Restart: ${BLUE}docker-compose --profile $COMPOSE_PROFILE restart${NC}"
else
    echo -e "${RED}❌ Failed to start containers!${NC}"
    echo -e "${YELLOW}📋 Checking logs:${NC}"
    docker-compose --profile $COMPOSE_PROFILE logs
    exit 1
fi