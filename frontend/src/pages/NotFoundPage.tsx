import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <SeoHead title="Page Not Found" />
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-electric-600 dark:bg-blue-950 dark:text-blue-400">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-extrabold text-slate-900 dark:text-white">
        404 — Page Not Found
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        The page or project demonstration you requested could not be found.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          Project Gallery
        </Link>
      </div>
    </div>
  );
}
