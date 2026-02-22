#!/bin/bash

# GitHub Setup Script for Sal-tech Solutions Website
# Run this script after downloading the project

echo "🚀 Setting up GitHub repository for Sal-tech Solutions..."

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Initialize git repository
echo "📁 Initializing git repository..."
git init

# Configure git (update with your details)
echo "⚙️  Configuring git..."
echo "Please enter your GitHub username:"
read username
echo "Please enter your email:"
read email

git config user.name "$username"
git config user.email "$email"

# Add all files
echo "📦 Adding files to repository..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Sal-tech Solutions website"

# Instructions for connecting to GitHub
echo ""
echo "=========================================="
echo "✅ Local repository created successfully!"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Create a new repository on GitHub:"
echo "   - Go to https://github.com/new"
echo "   - Name it: saltech-solutions (or your preferred name)"
echo "   - Make it Public"
echo "   - Do NOT initialize with README (we already have one)"
echo ""
echo "2. Connect your local repository:"
echo "   git remote add origin https://github.com/$username/saltech-solutions.git"
echo ""
echo "3. Push to GitHub:"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. Enable GitHub Pages:"
echo "   - Go to your repository on GitHub"
echo "   - Click Settings → Pages"
echo "   - Under 'Build and deployment', select 'GitHub Actions'"
echo ""
echo "Your website will be live at:"
echo "   https://$username.github.io/saltech-solutions"
echo ""
