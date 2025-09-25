'use client';

import { useState, useEffect } from 'react';

type FontTheme = 'forensic' | 'cyberpunk';

export default function FontThemeSwitcher() {
  const [theme, setTheme] = useState<FontTheme>('forensic');

  useEffect(() => {
    // Load saved theme from localStorage or default to forensic
    const saved = localStorage.getItem('fontTheme') as FontTheme;
    const initialTheme = (saved && (saved === 'forensic' || saved === 'cyberpunk')) ? saved : 'forensic';
    
    setTheme(initialTheme);
    
    // Use timeout to ensure DOM is ready
    setTimeout(() => {
      applyTheme(initialTheme);
    }, 100);
  }, []);

  const applyTheme = (newTheme: FontTheme) => {
    const root = document.documentElement;
    
    if (newTheme === 'forensic') {
      // Jura + IBM Plex Sans (Forensic/Dossier aesthetic)
      root.setAttribute('data-theme', 'forensic');
      
      // Apply fonts directly to elements
      const headings = document.querySelectorAll('.sci-fi-heading, .dossier-intro');
      const content = document.querySelectorAll('.readable-content');
      
      headings.forEach(el => {
        (el as HTMLElement).style.fontFamily = "'Jura', var(--font-jura), 'Arial Narrow', Arial, sans-serif";
      });
      
      content.forEach(el => {
        (el as HTMLElement).style.fontFamily = "'IBM Plex Sans', var(--font-ibm-plex-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      });
    } else {
      // Audiowide + Work Sans (Neon/Cyberpunk aesthetic)
      root.setAttribute('data-theme', 'cyberpunk');
      
      // Apply fonts directly to elements
      const headings = document.querySelectorAll('.sci-fi-heading, .dossier-intro');
      const content = document.querySelectorAll('.readable-content');
      
      headings.forEach(el => {
        (el as HTMLElement).style.fontFamily = "'Audiowide', var(--font-audiowide), Impact, Arial, sans-serif";
      });
      
      content.forEach(el => {
        (el as HTMLElement).style.fontFamily = "'Work Sans', var(--font-work-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      });
    }
  };

  const handleThemeChange = (newTheme: FontTheme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem('fontTheme', newTheme);
  };

  return (
    <div className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
        Typography Theme
      </div>
      <div className="space-y-2">
        <button
          onClick={() => handleThemeChange('forensic')}
          className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
            theme === 'forensic'
              ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 border border-blue-200 dark:border-blue-700'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          <div className="font-medium">Forensic</div>
          <div className="text-xs opacity-75">Jura + IBM Plex Sans</div>
        </button>
        <button
          onClick={() => handleThemeChange('cyberpunk')}
          className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
            theme === 'cyberpunk'
              ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 border border-blue-200 dark:border-blue-700'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          <div className="font-medium">Cyberpunk</div>
          <div className="text-xs opacity-75">Audiowide + Work Sans</div>
        </button>
      </div>
    </div>
  );
}