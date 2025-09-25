import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Note {
  slug: string;
  originalFilename: string;
  title: string;
  content: string;
  frontmatter: Record<string, unknown>;
}

const contentDirectory = path.join(process.cwd(), 'content');

function createSlug(filename: string): string {
  const nameWithoutExtension = filename.replace(/\.md$/, '');
  
  // Parse pattern like "1.1) Suomi 2068" -> "1/1/suomi-2068"
  const match = nameWithoutExtension.match(/^(\d+)\.(\d+)\)\s*(.+)$/);
  
  if (match) {
    const [, major, minor, title] = match;
    const cleanTitle = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with dashes
      .replace(/-+/g, '-') // Replace multiple dashes with single dash
      .replace(/^-|-$/g, ''); // Remove leading/trailing dashes
    
    return `${major}/${minor}/${cleanTitle}`;
  }
  
  // For files that don't match the pattern, create a simple slug
  return nameWithoutExtension
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function extractCleanTitle(filename: string): string {
  const nameWithoutExtension = filename.replace(/\.md$/, '');
  
  // Parse pattern like "1.1) Suomi 2068" -> "Suomi 2068"
  const match = nameWithoutExtension.match(/^(\d+)\.(\d+)\)\s*(.+)$/);
  
  if (match) {
    return match[3]; // Return just the title part without numbering
  }
  
  // For files that don't match the pattern, return the full name
  return nameWithoutExtension;
}

// Create a mapping to store slug -> filename relationships
const slugToFilenameMap = new Map<string, string>();

function initializeSlugMapping() {
  if (slugToFilenameMap.size > 0) return; // Already initialized
  
  try {
    const fileNames = fs.readdirSync(contentDirectory);
    fileNames
      .filter((name) => name.endsWith('.md'))
      .forEach((filename) => {
        const slug = createSlug(filename);
        slugToFilenameMap.set(slug, filename.replace(/\.md$/, ''));
      });
  } catch (error) {
    console.error('Failed to initialize slug mapping:', error);
  }
}

function getFilenameFromSlug(slug: string): string {
  initializeSlugMapping();
  return slugToFilenameMap.get(slug) || slug;
}

export function getAllNotes(): Note[] {
  const fileNames = fs.readdirSync(contentDirectory);
  const notes = fileNames
    .filter((name) => name.endsWith('.md'))
    .filter((name) => {
      const nameWithoutExt = name.replace(/\.md$/, '');
      // Exclude 1.9) files (internal documents, not for display)
      const excludeNineMatch = nameWithoutExt.match(/^(\d+)\.9\)/);
      // Exclude 1.0) files (already displayed as landing page content)
      const excludeZeroMatch = nameWithoutExt.match(/^(\d+)\.0\)/);
      return !excludeNineMatch && !excludeZeroMatch;
    })
    .map((name) => {
      const fullPath = path.join(contentDirectory, name);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      const baseFilename = name.replace(/\.md$/, '');
      
      return {
        slug: createSlug(name),
        originalFilename: baseFilename,
        title: data.title || extractCleanTitle(name),
        content,
        frontmatter: data,
      };
    });

  return notes;
}

export function getNoteBySlug(slug: string): Note | null {
  try {
    const filename = getFilenameFromSlug(slug);
    const fullPath = path.join(contentDirectory, `${filename}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      originalFilename: filename,
      title: data.title || extractCleanTitle(`${filename}.md`),
      content,
      frontmatter: data,
    };
  } catch {
    return null;
  }
}

export function getLandingPageContent(): Note | null {
  try {
    const fileNames = fs.readdirSync(contentDirectory);
    
    // Look for 1.0) files to use as landing page content
    const landingFile = fileNames.find((name) => {
      const nameWithoutExt = name.replace(/\.md$/, '');
      return nameWithoutExt.match(/^(\d+)\.0\)/);
    });
    
    if (!landingFile) {
      return null;
    }
    
    const fullPath = path.join(contentDirectory, landingFile);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    const baseFilename = landingFile.replace(/\.md$/, '');
    
    return {
      slug: 'landing',
      originalFilename: baseFilename,
      title: data.title || extractCleanTitle(landingFile),
      content,
      frontmatter: data,
    };
  } catch {
    return null;
  }
}