#!/bin/bash

# Personal Website Deployment Script

echo "🚀 Building Personal Website for Production..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run linting
echo "🔍 Running ESLint..."
npm run lint

# Build the project
echo "🏗️  Building project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo ""
    echo "🌐 Your website is ready for deployment!"
    echo ""
    echo "To test locally:"
    echo "  npm run start"
    echo ""
    echo "To deploy:"
    echo "  - Vercel: vercel --prod"
    echo "  - Netlify: netlify deploy --prod"
    echo "  - Or upload the .next folder to your hosting provider"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi