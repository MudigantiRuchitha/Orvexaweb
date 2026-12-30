import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Globe, Layers, Shield, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { PROGRAMME_OVERVIEW } from '../data/syllabus';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About the Programme"
        description="Overview of the Orvexa Technologies Future Skills Education Programme for Classes 7, 8, and 9."
      />
      <PageHeader
        badge="Programme Overview"
        title="About Orvexa Technologies – Future Skills Education Programme"
        subtitle="A progressive, age-appropriate enrichment programme introducing students to computer literacy, artificial intelligence, responsible digital practices and coding."
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Core Programme Specs Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Programme Structure & Delivery
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-3 pr-4">Programme Feature</th>
                  <th className="py-3">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Duration</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.duration}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Training Hours</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.trainingHours}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Delivery</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.delivery}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Teaching Method</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.teachingMethod}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Languages</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.languages}</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-200">Learning Areas</td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">{PROGRAMME_OVERVIEW.learningAreas}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Pillars */}
        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: 'Year-by-Year Progression',
              desc: 'Class 7 focuses on Digital Discovery & Scratch, Class 8 on AI Exploration & Intro Python, and Class 9 on Applied AI, Data & ML.',
            },
            {
              icon: Clock,
              title: '70% Hands-On Practice',
              desc: 'Every 3-hour week allocates 1 hour to theory, 1 hour to mentor demonstration, and 1 hour to student exercises and reflection.',
            },
            {
              icon: Globe,
              title: 'English & Telugu Support',
              desc: 'Concepts are explained in simple, age-appropriate English and Telugu so every student in the classroom can follow confidently.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <item.icon className="h-6 w-6 text-electric-600 dark:text-blue-400" />
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Mentor Responsibilities & Safety */}
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-electric-600 dark:text-blue-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Mentor Responsibilities
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {PROGRAMME_OVERVIEW.mentorResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Student Safety & Implementation Notes
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {PROGRAMME_OVERVIEW.studentSafetyPolicies.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-slate-100 p-4 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
              {PROGRAMME_OVERVIEW.implementationNote}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/curriculum/class-7"
            className="rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            Explore Class-Wise Curriculum
          </Link>
          <Link
            to="/projects"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Launch 13 Live Demos
          </Link>
        </div>
      </div>
    </>
  );
}
