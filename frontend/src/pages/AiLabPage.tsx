import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bot,
  BrainCircuit,
  CheckCircle2,
  FileCheck2,
  Play,
  Presentation,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

const FACT_CHECK_SCENARIOS = [
  {
    claim: '“Water boils at 100°C at standard sea-level atmospheric pressure.”',
    verdict: 'Verified',
    reason: 'Matches standard Class 7–9 science textbooks.',
  },
  {
    claim: '“Python was released in 2015 specifically for smartphone apps.”',
    verdict: 'Needs Correction',
    reason: 'False — Python was created by Guido van Rossum and first released in 1991.',
  },
];

export default function AiLabPage() {
  const [checkedIdx, setCheckedIdx] = useState<number | null>(null);

  const modules = [
    {
      icon: Sparkles,
      title: 'Prompt Engineering Lab',
      desc: 'Compare vague vs. structured prompts with Role, Context, Instructions, Constraints & Format.',
      to: '/projects/prompt-engineering-lab',
    },
    {
      icon: Bot,
      title: 'Educational AI Assistant',
      desc: 'Bilingual (English & Telugu) local knowledge-base chatbot covering 7 syllabus topics.',
      to: '/projects/educational-ai-assistant',
    },
    {
      icon: ShieldCheck,
      title: 'AI Awareness Poster Studio',
      desc: 'Create environmental, water, cyber & road safety posters with simulated AI suggestions.',
      to: '/projects/ai-awareness-poster',
    },
    {
      icon: Presentation,
      title: 'AI Presentation Builder',
      desc: 'Generate curated school-topic slide outlines, verify facts & export PPTX or PDF.',
      to: '/projects/ai-presentation-builder',
    },
    {
      icon: BrainCircuit,
      title: 'ML Image Classifier (TensorFlow.js)',
      desc: 'Train a real Conv2D neural network in-browser on geometric shapes with real confidence scores.',
      to: '/projects/ml-image-classifier',
    },
  ];

  return (
    <>
      <SeoHead
        title="AI Learning Lab"
        description="Explore prompt engineering, AI assistant, awareness posters, presentations, ML image classification, fact-checking, and responsible AI."
      />
      <PageHeader
        badge="Artificial Intelligence Hub"
        title="Orvexa AI Learning Lab"
        subtitle="Hands-on AI literacy, prompt engineering, machine learning demonstrations, fact-checking, and responsible AI habits."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div
              key={m.to}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <m.icon className="h-6 w-6 text-electric-600 dark:text-blue-400" />
                <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {m.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{m.desc}</p>
              </div>
              <Link
                to={m.to}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
              >
                <Play className="h-4 w-4" /> Open Activity
              </Link>
            </div>
          ))}
        </div>

        {/* Interactive Fact-Checking & AI Limitations */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 font-display text-lg font-bold">
              <FileCheck2 className="h-5 w-5 text-emerald-600" />
              <h2>Interactive Fact-Checking Exercise</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Click a sample AI statement below to inspect how students verify claims against reliable sources:
            </p>
            <div className="mt-4 space-y-3">
              {FACT_CHECK_SCENARIOS.map((sc, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCheckedIdx(i)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm transition hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-semibold">{sc.claim}</p>
                  {checkedIdx === i && (
                    <p className="mt-2 text-xs text-electric-600 dark:text-blue-400">
                      <strong>{sc.verdict}:</strong> {sc.reason}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 font-display text-lg font-bold">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h2>AI Limitations & Responsible AI</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>AI models predict patterns from training data; they do not truly &ldquo;understand&rdquo; facts.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Bias in training data can lead to unfair or incomplete answers.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Never share personal, sensitive, or identifying student information with AI tools.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
