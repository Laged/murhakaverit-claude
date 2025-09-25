'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkWikiLink from 'remark-wiki-link';
import remarkBreaks from 'remark-breaks';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <article className="readable-content">
      <ReactMarkdown
        remarkPlugins={[
          remarkGfm,
          remarkBreaks, // This handles single line breaks as paragraph breaks
          [remarkWikiLink, {
            pageResolver: (name: string) => [name.replace(/ /g, '-').toLowerCase()],
            hrefTemplate: (permalink: string) => `/notes/${permalink}`,
          }]
        ]}
        rehypePlugins={[
          rehypeHighlight,
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: 'wrap' }]
        ]}
        components={{
          // Optimize paragraphs for readability
          p: ({ children, ...props }) => (
            <p 
              className="mb-6 leading-relaxed text-gray-900 dark:text-gray-100"
              {...props}
            >
              {children}
            </p>
          ),
          // Style headings with sci-fi aesthetic and proper hierarchy
          h1: ({ children, ...props }) => (
            <h1 
              className="sci-fi-heading text-3xl mb-8 mt-12 leading-tight text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700 pb-3"
              {...props}
            >
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => (
            <h2 
              className="sci-fi-heading text-2xl mb-6 mt-10 leading-tight text-gray-800 dark:text-gray-200"
              {...props}
            >
              {children}
            </h2>
          ),
          h3: ({ children, ...props }) => (
            <h3 
              className="text-xl font-semibold mb-4 mt-8 leading-tight text-gray-900 dark:text-gray-100"
              style={{ fontFamily: 'var(--font-body)' }}
              {...props}
            >
              {children}
            </h3>
          ),
          // Style links for better readability
          a: ({ href, children, ...props }) => (
            <a 
              href={href} 
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 underline underline-offset-2 decoration-1 hover:decoration-2 transition-all"
              {...props}
            >
              {children}
            </a>
          ),
          // Style code blocks and inline code
          code: ({ className, children, ...props }) => (
            <code 
              className={`${className} bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono border border-gray-200 dark:border-gray-700`}
              {...props}
            >
              {children}
            </code>
          ),
          // Style blockquotes
          blockquote: ({ children, ...props }) => (
            <blockquote 
              className="border-l-4 border-gray-300 dark:border-gray-600 pl-6 my-6 italic text-gray-700 dark:text-gray-300"
              {...props}
            >
              {children}
            </blockquote>
          ),
          // Style lists with proper spacing
          ul: ({ children, ...props }) => (
            <ul 
              className="mb-6 ml-6 space-y-2 list-disc"
              {...props}
            >
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol 
              className="mb-6 ml-6 space-y-2 list-decimal"
              {...props}
            >
              {children}
            </ol>
          ),
          li: ({ children, ...props }) => (
            <li 
              className="leading-relaxed"
              {...props}
            >
              {children}
            </li>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}