import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Play, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { useApp } from '../context/AppContext';
import { PROJECTS } from '../data/projects';

export default function ProjectsGalleryPage() {
  const { language, t } = useApp();
  const [filter, setFilter] = useState<'all' | 7 | 8 | 9>('all');

  const visibleProjects = PROJECTS.filter((p) => filter === 'all' || p.classLevel === filter);

  return (
    <>
      <SeoHead
        title="Interactive Project Gallery"
        description="Filter and launch all 13 working interactive project demonstrations for Classes 7, 8, and 9."
      />
      <PageHeader
        badge="13 Live Working Demonstrations"
        title="Interactive Project Gallery"
        subtitle="Filter by class level and launch any project to test it live in your browser."
        actions={
          <div className="flex flex-wrap gap-2">
            {(['all', 7, 8, 9] as const).map((lvl) => (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => setFilter(lvl)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  filter === lvl
                    ? 'bg-electric-600 text-white shadow-sm'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {lvl === 'all' ? t('allClasses') : `Class ${lvl}`}
              </button>
            ))}
          </div>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <div>
                {/* Visual Preview Header */}
                <div className="mb-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-navy-900 to-electric-600 px-4 py-3 text-white">
                  <span className="font-mono text-xs font-bold">
                    PROJECT #{project.number}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                      Class {project.classLevel}
                    </span>
                    <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                      {project.difficulty}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'te' ? project.titleTe : project.title}
                  </h2>
                </div>

                {project.isSimulation && (
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    {project.simulationLabel}
                  </span>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {language === 'te' ? project.shortDescriptionTe : project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {project.learningObjectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{t('launchLiveDemo')}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
