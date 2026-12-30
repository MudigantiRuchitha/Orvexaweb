import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  Globe2,
  Layers,
  Play,
  Presentation,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SeoHead } from '../components/SeoHead';
import { CLASS_CURRICULA, PROGRAMME_OVERVIEW } from '../data/syllabus';
import { PROJECTS } from '../data/projects';

export default function HomePage() {
  const { language, t } = useApp();

  const stats = [
    { label: 'Target Grades', value: 'Classes 7, 8 & 9' },
    { label: 'Duration', value: '6 Months / 24 Weeks' },
    { label: 'Training Hours', value: '72 Hours / Batch (3 hrs/wk)' },
    { label: 'Methodology', value: '30% Theory • 70% Practical' },
    { label: 'Live Demos', value: '13 Interactive Projects' },
    { label: 'Instruction', value: 'English & Telugu' },
  ];

  const featuredProjects = [PROJECTS[2], PROJECTS[6], PROJECTS[7], PROJECTS[10], PROJECTS[11], PROJECTS[12]];

  const skills = [
    { icon: Cpu, title: 'Computer Fundamentals', desc: 'Hardware, OS navigation, file organization & internet safety.' },
    { icon: Sparkles, title: 'AI Literacy & Prompting', desc: 'Understanding AI, writing structured prompts & fact-checking.' },
    { icon: Layers, title: 'Block-Based Coding', desc: 'Events, loops, conditions, animations & interactive games.' },
    { icon: Terminal, title: 'Python Programming', desc: 'Variables, input/output, conditions, loops, functions & lists.' },
    { icon: BrainCircuit, title: 'Data & Machine Learning', desc: 'Dataset handling, visual charts & browser ML classification.' },
    { icon: ShieldCheck, title: 'Digital Ethics & Safety', desc: 'Privacy protection, bias awareness & responsible AI habits.' },
  ];

  return (
    <>
      <SeoHead
        title="Orvexa Technologies – Future Skills Education Programme"
        description="Preparing students in Classes 7, 8 & 9 for an AI-powered future through computer literacy, AI, coding and 13 live project demonstrations."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.22),transparent_45%),radial-gradient(circle_at_80%_15%,rgba(124,58,237,0.2),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-blue-300" />
              {t('heroBadge')}
            </span>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t('heroTitle')}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t('heroSubtitle')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-electric-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:bg-electric-400"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t('exploreDemos')}</span>
              </Link>
              <Link
                to="/curriculum/class-7"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-navy-900/80 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-navy-800"
              >
                <BookOpen className="h-4 w-4" />
                <span>{t('viewCurriculum')}</span>
              </Link>
              <Link
                to="/presentation"
                className="inline-flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-5 py-3.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20"
              >
                <Presentation className="h-4 w-4" />
                <span>{t('launchPresentation')}</span>
              </Link>
            </div>
          </motion.div>

          {/* Interactive Educational Illustration Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12 lg:col-span-5 lg:mt-0"
          >
            <div className="rounded-2xl border border-slate-700/70 bg-navy-900/90 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Interactive Lab Suite
                  </span>
                </div>
                <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-[11px] font-medium text-blue-300">
                  Browser-Native
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    icon: Layers,
                    title: 'Class 7 • Block Coding & Posters',
                    sub: 'Blockly stage, Digital Poster Maker & Quiz',
                    to: '/projects/block-coding-playground',
                    color: 'text-blue-400 bg-blue-500/10',
                  },
                  {
                    icon: Terminal,
                    title: 'Class 8 • Python & Prompt Lab',
                    sub: 'Real Pyodide Python + Prompt Engineering',
                    to: '/projects/python-playground',
                    color: 'text-violet-400 bg-violet-500/10',
                  },
                  {
                    icon: BrainCircuit,
                    title: 'Class 9 • TensorFlow.js & Data',
                    sub: 'In-browser ML Image Classifier & Charts',
                    to: '/projects/ml-image-classifier',
                    color: 'text-emerald-400 bg-emerald-500/10',
                  },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex items-center justify-between rounded-xl border border-slate-800 bg-navy-950/70 p-3.5 transition hover:border-blue-500/50 hover:bg-navy-800/80"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.sub}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-blue-400" />
                  </Link>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-white">24</p>
                  <p className="text-[11px] text-slate-400">Weeks</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">72h</p>
                  <p className="text-[11px] text-slate-400">Per Batch</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">13</p>
                  <p className="text-[11px] text-slate-400">Live Demos</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programme Key Facts Strip */}
      <section className="border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {s.label}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-navy-900 dark:text-white">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grade-wise Learning Pathways */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {t('gradePathwaysTitle')}
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Each grade follows a distinct 24-week pathway so students build skills year by year rather than repeating the same material.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {([7, 8, 9] as const).map((grade) => {
              const cur = CLASS_CURRICULA[grade];
              return (
                <div
                  key={grade}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div>
                    <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-electric-600 dark:bg-blue-950 dark:text-blue-300">
                      Class {grade}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {cur.title.replace(`Class ${grade} – `, '')}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cur.learningObjective}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {cur.practicalProjects.slice(0, 3).map((proj) => (
                        <li key={proj} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                      to={`/curriculum/${cur.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-500 dark:text-blue-400"
                    >
                      <span>View 24-Week Syllabus</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Working Project Demonstrations */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t('featuredProjectsTitle')}
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Every practical project in the syllabus runs live in the browser — click any demo to test it yourself.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-500 dark:text-blue-400"
            >
              <span>View All 13 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-navy-900 px-2.5 py-1 text-xs font-semibold text-white dark:bg-electric-600">
                      Class {project.classLevel}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'te' ? project.titleTe : project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {language === 'te' ? project.shortDescriptionTe : project.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500"
                  >
                    <Play className="h-4 w-4" />
                    <span>{t('launchLiveDemo')}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Teaching Methodology */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t('skillsTitle')}
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Balanced progression across computer literacy, AI awareness, logical thinking, coding, and data skills.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div
                    key={skill.title}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <skill.icon className="h-5 w-5 text-electric-600 dark:text-blue-400" />
                    <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {skill.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {t('methodologyTitle')}
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Each batch receives 3 hours per week for 24 weeks (72 hours total), with a recommended 30% theory and 70% guided practical balance.
              </p>

              <div className="mt-6 space-y-3">
                {PROGRAMME_OVERVIEW.weeklySessions.map((s) => (
                  <div
                    key={s.session}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-navy-900 dark:text-white">
                        {s.session}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{s.activity}</p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                      {s.duration}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/80 p-5 dark:border-blue-900 dark:bg-blue-950/40">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-blue-200">
                  <Globe2 className="h-4 w-4 text-electric-600 dark:text-blue-400" />
                  <span>Bilingual Instruction & Responsible AI</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  Mentors explain concepts in simple, age-appropriate English and Telugu, demonstrate every activity before student practice, and enforce strict student privacy & AI fact-checking habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Responsible AI */}
      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-electric-600 dark:text-blue-400" />
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {t('benefitsTitle')}
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Hands-on 70% practical learning inside the school computer laboratory.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Structured 100-mark assessment framework with project rubrics and monthly checks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>No mandatory personal student accounts or paid third-party API keys required.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Clear English and Telugu support for inclusive classroom comprehension.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {t('safetyTitle')}
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {PROGRAMME_OVERVIEW.studentSafetyPolicies.slice(0, 4).map((policy) => (
                  <li key={policy} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                    <span>{policy}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* School Partnership CTA */}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-electric-600 p-8 text-white shadow-lg sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  {t('partnershipCtaTitle')}
                </h2>
                <p className="mt-2 text-sm text-blue-100 sm:text-base">
                  Review lab requirements, mentor responsibilities, and the full 24-week syllabus, or launch Presentation Mode for your school management meeting.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/partnership"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-blue-50"
                >
                  <Bot className="h-4 w-4" />
                  <span>School Partnership Details</span>
                </Link>
                <Link
                  to="/presentation"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Presentation Mode</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
