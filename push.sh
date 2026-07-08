#!/bin/bash

# Exit on first error
set -e

echo "=== Git Repository Initialization ==="

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "Initializing new Git repository..."
    git init
else
    echo "Git repository already initialized."
fi

# Configure local git user
echo "Configuring git user..."
git config user.name "Antonio Victory"
git config user.email "antoniovictorysembiringotaku@gmail.com"

# Set main branch
echo "Setting default branch to main..."
git checkout -b main || git branch -M main

# Add all files (respecting .gitignore)
echo "Adding files to stage..."
git add .

# Check if there is anything to commit
if git diff --cached --quiet; then
    echo "No changes to commit."
else
    echo "Creating commit..."
    git commit -m "feat: initial commit for BizTranslate AI with professional README, favicon, and system alert translations"
fi

# Set remote URL
echo "Configuring remote origin..."
REMOTE_URL="https://github.com/victoryantonio/IT-to-Business-Translator.git"

# Remove existing remote if it exists
git remote remove origin || true
git remote add origin "$REMOTE_URL"

# Check if GITHUB_TOKEN is available
if [ -n "$GITHUB_TOKEN" ]; then
    echo "GITHUB_TOKEN is detected in environment."
    # Mask token in printout
    echo "Attempting to push to remote repository on main branch..."
    
    # Run the push using the token embedded in the URL
    AUTH_REMOTE_URL="https://${GITHUB_TOKEN}@github.com/victoryantonio/IT-to-Business-Translator.git"
    git push -u "$AUTH_REMOTE_URL" main --force
    echo "SUCCESS: Code pushed successfully to GitHub!"
else
    echo "WARNING: GITHUB_TOKEN is NOT set in your environment variables."
    echo "We have initialized the Git repository, staged your files, and created the commit locally."
    echo "To push this repository to GitHub, please follow these simple steps:"
    echo "1. Go to AI Studio Settings -> Secrets/Environment Variables."
    echo "2. Add a new secret named 'GITHUB_TOKEN' with your GitHub Personal Access Token (PAT) containing 'repo' permission."
    echo "3. Once added, we can run this push script again to complete the transfer!"
fi
