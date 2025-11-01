#!/bin/bash

echo "🚀 Starting deployment..."
echo ""

# Check if git remote exists
if ! git remote | grep -q "origin"; then
    echo "❌ Error: No git remote 'origin' found!"
    echo "Please run: git remote add origin https://github.com/YOUR_USERNAME/task-board-app.git"
    exit 1
fi

# Add all changes
echo "📦 Adding files..."
git add .

# Commit with message
echo "💾 Committing changes..."
if [ -z "$1" ]; then
    git commit -m "Update task board app - $(date)"
else
    git commit -m "$1"
fi

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push origin master

# Deploy to GitHub Pages
echo "🌐 Deploying to GitHub Pages..."
npm run deploy

echo ""
echo "✅ Deployment complete!"
echo "🔗 Your app will be live at: $(grep homepage package.json | cut -d'"' -f4)"
echo ""
echo "Note: It may take 1-2 minutes for changes to appear."
