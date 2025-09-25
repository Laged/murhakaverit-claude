import Link from 'next/link';
import { getAllNotes, getLandingPageContent } from '@/lib/content';
import MarkdownRenderer from '@/components/MarkdownRenderer';

export default function Home() {
  const notes = getAllNotes();
  const landingContent = getLandingPageContent();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 max-w-6xl">
        <main>
          {/* Landing page content (1.0 files) - at the very top */}
          {landingContent && (
            <section className="mb-16">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-6 md:p-8 lg:p-12 border border-gray-200 dark:border-gray-700">
                <header className="mb-10 text-center">
                  <h1 className="sci-fi-heading text-4xl md:text-5xl mb-6 text-gray-900 dark:text-gray-100 leading-tight">
                    {landingContent.title}
                  </h1>
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
                </header>
                <MarkdownRenderer content={landingContent.content} />
              </div>
            </section>
          )}

          {/* Document Archive */}
          <section>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {notes.map((note) => (
                <Link 
                  key={note.slug} 
                  href={`/notes/${note.slug}`}
                  className="group block p-4 sm:p-6 md:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                >
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {note.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-base line-clamp-3 leading-relaxed">
                    {note.content.slice(0, 180)}...
                  </p>
                  <div className="mt-4 text-sm text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more →
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
