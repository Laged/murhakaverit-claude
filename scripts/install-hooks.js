#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const hookContent = `#!/bin/bash

# Pre-commit hook for Murhakaverit
# Syncs content, lints, and builds before accepting commits

set -e  # Exit on any error

echo "🔄 Pre-commit hook: Starting checks..."

# Colors for output
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
BLUE='\\033[0;34m'
NC='\\033[0m' # No Color

# Function to print colored output
print_step() {
    echo -e "\${BLUE}[STEP]\${NC} $1"
}

print_success() {
    echo -e "\${GREEN}[SUCCESS]\${NC} $1"
}

print_error() {
    echo -e "\${RED}[ERROR]\${NC} $1"
}

print_warning() {
    echo -e "\${YELLOW}[WARNING]\${NC} $1"
}

# Step 1: Sync content from Jubensha vault
print_step "Syncing content from Jubensha vault..."
if nix develop --command node scripts/sync-content.js; then
    print_success "Content synced successfully"
else
    print_error "Content sync failed"
    exit 1
fi

# Step 2: Add any new content files to git
print_step "Adding synced content files..."
git add content/

# Step 3: Run linting
print_step "Running ESLint..."
if nix develop --command npm run lint; then
    print_success "Linting passed"
else
    print_error "Linting failed - please fix errors before committing"
    exit 1
fi

# Step 4: Run build to ensure everything compiles
print_step "Running build..."
if nix develop --command npm run build; then
    print_success "Build successful"
else
    print_error "Build failed - please fix errors before committing"
    exit 1
fi

# Step 5: Check for any remaining unstaged changes in content
print_step "Checking for unstaged content changes..."
if git diff --quiet content/; then
    print_success "No unstaged content changes"
else
    print_warning "Content was updated - adding changes to commit"
    git add content/
fi

print_success "All pre-commit checks passed! ✅"
echo ""
echo "Commit includes:"
echo "- ✅ Latest content from Jubensha vault"
echo "- ✅ Linted and error-free code"
echo "- ✅ Verified build success"
echo ""
`;

const projectRoot = path.resolve(__dirname, '..');
const hookPath = path.join(projectRoot, '.git', 'hooks', 'pre-commit');

// Check if .git directory exists
const gitDir = path.join(projectRoot, '.git');
if (!fs.existsSync(gitDir)) {
    console.error('❌ Error: .git directory not found. Please run "git init" first.');
    process.exit(1);
}

// Create hooks directory if it doesn't exist
const hooksDir = path.join(gitDir, 'hooks');
if (!fs.existsSync(hooksDir)) {
    fs.mkdirSync(hooksDir, { recursive: true });
}

// Write the hook file
try {
    fs.writeFileSync(hookPath, hookContent, { mode: 0o755 });
    console.log('✅ Pre-commit hook installed successfully!');
    console.log(`Hook location: ${hookPath}`);
    console.log('');
    console.log('The hook will now run before every commit to:');
    console.log('- 🔄 Sync content from your Jubensha vault');
    console.log('- 🔍 Run ESLint checks');
    console.log('- 🏗️  Verify the build works');
    console.log('- 📦 Include any content updates in the commit');
} catch (error) {
    console.error('❌ Error installing pre-commit hook:', error.message);
    process.exit(1);
}