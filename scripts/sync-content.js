#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

// Define paths
const projectRoot = path.resolve(__dirname, '..');
const contentDir = path.join(projectRoot, 'content');
const sourceDir = path.join(os.homedir(), 'Jubensha', 'Pelit', 'NKL2068', '1) Taustavaihe');

console.log('🔄 Syncing content from Jubensha vault...');
console.log(`Source: ${sourceDir}`);
console.log(`Target: ${contentDir}`);

// Check if source directory exists
if (!fs.existsSync(sourceDir)) {
    console.error(`❌ Error: Source directory does not exist: ${sourceDir}`);
    console.error('Please check the path to your Jubensha vault.');
    process.exit(1);
}

// Create content directory if it doesn't exist
if (!fs.existsSync(contentDir)) {
    fs.mkdirSync(contentDir, { recursive: true });
}

// Remove existing content (clean slate)
console.log('🗑️  Cleaning existing content...');
try {
    const existingFiles = fs.readdirSync(contentDir);
    for (const file of existingFiles) {
        const filePath = path.join(contentDir, file);
        fs.unlinkSync(filePath);
    }
    if (existingFiles.length > 0) {
        console.log('✅ Cleaned content directory');
    } else {
        console.log('✅ Content directory already empty');
    }
} catch (error) {
    console.log('✅ Content directory already empty');
}

// Copy all .md files from source to content directory (excluding 1.9 files)
console.log('📂 Copying markdown files...');
try {
    const sourceFiles = fs.readdirSync(sourceDir);
    const markdownFiles = sourceFiles
        .filter(file => file.endsWith('.md'))
        .filter(file => {
            // Exclude 1.9) files (internal GM documents)
            const nameWithoutExt = file.replace(/\.md$/, '');
            const excludeMatch = nameWithoutExt.match(/^(\d+)\.9\)/);
            return !excludeMatch;
        });
    
    if (markdownFiles.length === 0) {
        console.log('⚠️  No .md files found in source directory (after filtering)');
        process.exit(0);
    }
    
    // Copy each markdown file
    for (const file of markdownFiles) {
        const sourcePath = path.join(sourceDir, file);
        const targetPath = path.join(contentDir, file);
        fs.copyFileSync(sourcePath, targetPath);
    }
    
    console.log(`✅ Copied ${markdownFiles.length} markdown files`);
    
    // List the copied files
    console.log('📄 Files copied:');
    for (const file of markdownFiles) {
        console.log(`  ${file}`);
    }
    
    // Check for excluded files and report them
    const excludedFiles = sourceFiles
        .filter(file => file.endsWith('.md'))
        .filter(file => {
            const nameWithoutExt = file.replace(/\.md$/, '');
            const excludeMatch = nameWithoutExt.match(/^(\d+)\.9\)/);
            return excludeMatch;
        });
    
    if (excludedFiles.length > 0) {
        console.log('🚫 Files excluded (GM-only documents):');
        for (const file of excludedFiles) {
            console.log(`  ${file}`);
        }
    }
    
} catch (error) {
    console.error(`❌ Error copying files: ${error.message}`);
    process.exit(1);
}

console.log('');
console.log('🎉 Content sync complete!');
console.log("You can now run 'npm run dev' to see the updated content.");