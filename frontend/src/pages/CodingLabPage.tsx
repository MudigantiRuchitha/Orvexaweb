import { Suspense, lazy, useState } from 'react';
import { Code2, Layers, Loader2, Terminal } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

const BlockCodingPlayground = lazy(() => import('../demos/class7/BlockCodingPlayground'));
const PythonPlayground = lazy(() => import('../demos/class8/PythonPlayground'));

interface Challenge {
  id: string;
  grade: 7 | 8 | 9;
  topic: string;
  title: string;
  description: string;
  starterPython: string;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'c7-algo',
    grade: 7,
    topic: 'Algorithms & Sequences',
    title: 'Step-by-Step Morning Algorithm',
    description: 'Use Block Coding or print statements to order steps cleanly.',
    starterPython: `# Class 7 Logical Thinking: Step-by-step sequence\nsteps = ["Wake up", "Pack school bag", "Attend computer lab"]\nfor i, step in enumerate(steps, 1):\n    print(f"Step {i}: {step}")`,
  },
  {
    id: 'c8-cond',
    grade: 8,
    topic: 'Flowcharts & Conditions',
    title: 'Even or Odd Number Checker',
    description: 'Practice if/else conditional branching in Python.',
    starterPython: `# Class 8 Conditions\nnum = 42\nif num % 2 == 0:\n    print(num, "is Even")\nelse:\n    print(num, "is Odd")`,
  },
  {
    id: 'c9-func',
    grade: 9,
    topic: 'Functions & Lists',
    title: 'Calculate Average Marks with a Function',
    description: 'Write a reusable function that processes a Python list of marks.',
    starterPython: `# Class 9 Functions & Lists\ndef calculate_average(marks):\n    return sum(marks) / len(marks)\n\nscores = [85, 90, 78, 92]\nprint("Average Score:", calculate_average(scores))`,
  },
];

export default function CodingLabPage() {
  const [activeTab, setActiveTab] = useState<'python' | 'blockly'>('python');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge>(CHALLENGES[0]);

  return (
    <>
      <SeoHead
        title="Coding Lab"
        description="Interactive Blockly visual coding and Pyodide Python programming lab for Classes 7, 8, and 9."
      />
      <PageHeader
        badge="Blockly + Python (Pyodide)"
        title="Orvexa Coding Lab"
        subtitle="Practice algorithms, flowcharts, conditions, loops, functions, lists, and beginner challenges across Classes 7, 8, and 9."
        actions={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('python')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold ${
                activeTab === 'python'
                  ? 'bg-electric-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Terminal className="h-4 w-4" /> Python Editor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('blockly')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold ${
                activeTab === 'blockly'
                  ? 'bg-electric-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Layers className="h-4 w-4" /> Block Coding
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Grade-based Challenges */}
        <div className="grid gap-4 md:grid-cols-3">
          {CHALLENGES.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setSelectedChallenge(ch);
                setActiveTab('python');
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                selectedChallenge.id === ch.id
                  ? 'border-electric-500 bg-blue-50/70 dark:bg-blue-950/40'
                  : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold text-electric-600">
                <span>Class {ch.grade}</span>
                <span>{ch.topic}</span>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                <Code2 className="h-4 w-4" /> {ch.title}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{ch.description}</p>
            </button>
          ))}
        </div>

        <Suspense
          fallback={
            <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <Loader2 className="h-6 w-6 animate-spin text-electric-600" />
            </div>
          }
        >
          {activeTab === 'python' ? (
            <PythonPlayground key={selectedChallenge.id} initialCode={selectedChallenge.starterPython} />
          ) : (
            <BlockCodingPlayground />
          )}
        </Suspense>
      </div>
    </>
  );
}
