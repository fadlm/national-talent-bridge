#!/bin/bash

# National Talent Bridge Initiative - GitHub Setup Script
# This script helps you push the project to GitHub

echo "=================================="
echo "National Talent Bridge Initiative"
echo "GitHub Setup Script"
echo "=================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first:"
    echo "   https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git is installed"
echo ""

# Get GitHub username
echo "Enter your GitHub username:"
read username

# Get email
echo "Enter your email address:"
read email

# Get name
echo "Enter your full name:"
read fullname

echo ""
echo "Setting up Git configuration..."
git config user.name "$fullname"
git config user.email "$email"

echo ""
echo "Initializing Git repository..."
git init

echo ""
echo "Adding all files..."
git add .

echo ""
echo "Creating initial commit..."
git commit -m "Initial commit: National Talent Bridge Initiative website"

echo ""
echo "Connecting to GitHub..."
git remote add origin "https://github.com/$username/national-talent-bridge.git"

echo ""
echo "Pushing to GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Go to: https://github.com/$username/national-talent-bridge"
echo "2. Click 'Settings' → 'Pages'"
echo "3. Under 'Build and deployment', select 'GitHub Actions'"
echo "4. Wait 2-3 minutes for deployment"
echo ""
echo "Your website will be live at:"
echo "   https://$username.github.io/national-talent-bridge"
echo ""
echo "For custom domain setup, see GITHUB_SETUP.md"
echo ""
