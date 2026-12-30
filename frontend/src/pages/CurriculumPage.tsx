import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Play,
  Wrench,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { CLASS_CURRICULA } from '../data/syllabus';
import { PROJECTS } from '../data/projects';

export default function CurriculumPage() {
  const { classSlug } = useParams<{ classSlug: string }>();
  const classLevel: 7 | 8 | 9 =
    classSlug === 'class-8' ? 8 : classSlug === 'class-9' ? 9 : 7;

  const curriculum = CLASS_CURRICULA[classLevel];
  const classProjects = PROJECTS.filter((p) => p.classLevel === classLevel);
  const [expandedWeek, setExpandedWeek] = useState<number>(0);

  return (
    <>
      <SeoHead
        title={curriculum.title}
        description={curriculum.learningObjective}
      />

      <PageHeader
        badge={`24-Week Syllabus • 72 Hours`}
        title={curriculum.title}
        subtitle={curriculum.subtitle}
        actions={
          <div className="flex flex-wrap gap-2">
            {([7, 8, 9] as const).map((g) => (
              <Link
                key={g}
                to={`/curriculum/class-${g}`}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  g === classLevel
                    ? 'bg-electric-600 text-white shadow-sm'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                Class {g}
              </Link>
            ))}
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Learning Objective & Expected Outcome */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-bold text-electric-600 dark:text-blue-400">
              <BookOpen className="h-4 w-4" />
              <span>Learning Objective</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {curriculum.learningObjective}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
              <Award className="h-4 w-4" />
              <span>Expected Learning Outcome</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {curriculum.expectedOutcome}
            </p>
          </div>
        </div>

        {/* Interactive 24-Week Timeline */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Interactive 24-Week Curriculum Timeline
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              12 Modules • 2 Weeks Each
            </span>
          </div>

          <div className="space-y-3">
            {curriculum.modules.map((mod, idx) => {
              const isOpen = expandedWeek === idx;
              return (
                <div
                  key={mod.weeks}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white transition dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedWeek(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-lg bg-navy-900 px-3 py-1 text-xs font-bold text-white dark:bg-electric-600">
                        {mod.weeks}
                      </span>
                      <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {mod.title}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/50">
                      <div className="grid gap-4 md:grid-cols-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Topics & Learning Content
                          </p>
                          <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                            {mod.topics}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Practical Activity
                          </p>
                          <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                            {mod.practicalActivity}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Recommended Technologies
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {mod.tools.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Suggested Tools & Syllabus Practical Projects */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
              <Wrench className="h-5 w-5 text-electric-600 dark:text-blue-400" />
              <h2>Suggested Tools & Platforms</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {curriculum.suggestedTools.map((tool) => (
                <li key={tool} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Syllabus Practical Projects & Assessment
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {curriculum.practicalProjects.map((proj) => (
                <li key={proj} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{proj}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {curriculum.assessmentNote}
            </p>
          </div>
        </div>

        {/* Live Project Demos for This Class */}
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Live Project Demonstrations for Class {classLevel}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {classProjects.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="text-xs font-semibold text-electric-600 dark:text-blue-400">
                    Project #{p.number} • {p.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {p.shortDescription}
                  </p>
                </div>
                <Link
                  to={`/projects/${p.slug}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
                >
                  <Play className="h-4 w-4" />
                  <span>Launch Live Demo</span>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
