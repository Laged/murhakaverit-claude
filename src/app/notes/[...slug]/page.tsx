import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getNoteBySlug, getAllNotes } from '@/lib/content';
import MarkdownRenderer from '@/components/MarkdownRenderer';

interface NotePageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const notes = getAllNotes();
  return notes.map((note) => ({
    slug: note.slug.split('/'),
  }));
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const slugString = slug.join('/');
  const note = getNoteBySlug(slugString);

  if (!note) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-4 sm:py-6 md:py-8 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 transition-colors"
          >
            ← Back to Notes
          </Link>
        </nav>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 sm:p-6 md:p-8 lg:p-12">
          <header className="mb-10 text-center">
            <p className="dossier-intro text-sm mb-4 text-gray-500 dark:text-gray-400">
              Document Classification • {note.originalFilename}
            </p>
            <h1 className="sci-fi-heading text-3xl md:text-4xl mb-4 text-gray-900 dark:text-gray-100 leading-tight max-w-4xl mx-auto">
              {note.title}
            </h1>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
          </header>

          <MarkdownRenderer content={note.content} />
        </div>
      </div>
    </div>
  );
}