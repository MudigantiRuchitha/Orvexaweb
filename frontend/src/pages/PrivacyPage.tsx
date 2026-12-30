import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { PROGRAMME_OVERVIEW } from '../data/syllabus';

export default function PrivacyPage() {
  return (
    <>
      <SeoHead title="Privacy Policy & Student Safety" />
      <PageHeader
        badge="Student Safety First"
        title="Privacy Policy & Responsible AI Standards"
        subtitle="Built specifically for school environments without mandatory accounts, external tracking, or personal data collection."
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <ShieldCheck className="h-5 w-5 text-electric-600" />
            <h2 className="font-display">Local-Only Demonstration Architecture</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>No student login, personal email, or third-party AI API keys are required.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>All Python execution (Pyodide) and Machine Learning image classification (TensorFlow.js) run locally inside the user&apos;s browser.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>Non-sensitive demo preferences (language, theme, sample quiz history) are stored only in browser localStorage and can be cleared at any time from the footer.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>All sample datasets and student marks examples use fictional names.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Syllabus Student Safety & Responsible AI Policy
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {PROGRAMME_OVERVIEW.studentSafetyPolicies.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
