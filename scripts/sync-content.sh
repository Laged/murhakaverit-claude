#!/bin/bash

# Sync Content Script - Updates content folder from Jubensha vault
# Usage: ./scripts/sync-content.sh

set -e  # Exit on any error

# Define paths
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
CONTENT_DIR="$PROJECT_ROOT/content"
SOURCE_DIR="$HOME/Jubensha/Pelit/NKL2068/1) Taustavaihe"

echo "🔄 Syncing content from Jubensha vault..."
echo "Source: $SOURCE_DIR"
echo "Target: $CONTENT_DIR"

# Check if source directory exists
if [ ! -d "$SOURCE_DIR" ]; then
    echo "❌ Error: Source directory does not exist: $SOURCE_DIR"
    echo "Please check the path to your Jubensha vault."
    exit 1
fi

# Create content directory if it doesn't exist
mkdir -p "$CONTENT_DIR"

# Remove existing content (clean slate)
echo "🗑️  Cleaning existing content..."
if [ -d "$CONTENT_DIR" ] && [ "$(ls -A "$CONTENT_DIR" 2>/dev/null)" ]; then
    rm -rf "$CONTENT_DIR"/*
    echo "✅ Cleaned content directory"
else
    echo "✅ Content directory already empty"
fi

# Copy .md files from source to content directory (excluding 1.9 files)
echo "📂 Copying markdown files..."
if ls "$SOURCE_DIR"/*.md 1> /dev/null 2>&1; then
    # Copy files, excluding 1.9) pattern
    COPIED_COUNT=0
    EXCLUDED_FILES=()
    
    for file in "$SOURCE_DIR"/*.md; do
        filename=$(basename "$file")
        # Check if file matches 1.9) pattern (exclude GM documents)
        if [[ $filename =~ ^[0-9]+\.9\) ]]; then
            EXCLUDED_FILES+=("$filename")
        else
            cp "$file" "$CONTENT_DIR"/
            ((COPIED_COUNT++))
        fi
    done
    
    echo "✅ Copied $COPIED_COUNT markdown files"
    
    # List the copied files
    if [ $COPIED_COUNT -gt 0 ]; then
        echo "📄 Files copied:"
        for file in "$CONTENT_DIR"/*.md; do
            basename "$file"
        done
    fi
    
    # List excluded files
    if [ ${#EXCLUDED_FILES[@]} -gt 0 ]; then
        echo "🚫 Files excluded (GM-only documents):"
        for file in "${EXCLUDED_FILES[@]}"; do
            echo "  $file"
        done
    fi
else
    echo "⚠️  No .md files found in source directory"
fi

echo ""
echo "🎉 Content sync complete!"
echo "You can now run 'npm run dev' to see the updated content."