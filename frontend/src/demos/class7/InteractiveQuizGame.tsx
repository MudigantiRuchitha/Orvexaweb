import React, { useState } from 'react';
import { CheckCircle2, Plus, RotateCcw, XCircle } from 'lucide-react';
import { STORAGE_KEYS, storageService } from '../../services/storage';

interface QuizQuestion {
  id: string;
  category: 'Computer Fundamentals' | 'Basic AI' | 'Internet Safety';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DEFAULT_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Computer Fundamentals',
    question: 'Which of the following is an OUTPUT device?',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Microphone'],
    correctIndex: 2,
    explanation: 'A monitor displays visual information from the computer, making it an output device.',
  },
  {
    id: 'q2',
    category: 'Computer Fundamentals',
    question: 'What is the purpose of folders in an operating system?',
    options: [
      'To cool down the CPU',
      'To organize and group related files neatly',
      'To increase internet speed',
      'To replace the keyboard',
    ],
    correctIndex: 1,
    explanation: 'Folders help students and users keep documents, images, and projects organized.',
  },
  {
    id: 'q3',
    category: 'Basic AI',
    question: 'Which is an everyday example of Artificial Intelligence?',
    options: [
      'A wooden ruler',
      'Voice assistant understanding spoken questions',
      'A manual light switch',
      'A printed notebook',
    ],
    correctIndex: 1,
    explanation: 'Voice assistants use AI speech recognition and language understanding to answer questions.',
  },
  {
    id: 'q4',
    category: 'Basic AI',
    question: 'What should you always do after reading an answer from an AI tool?',
    options: [
      'Assume it is 100% true without checking',
      'Verify the facts with textbooks or reliable sources',
      'Share your home address with it',
      'Delete your school notes',
    ],
    correctIndex: 1,
    explanation: 'AI tools can make mistakes, so checking facts against reliable sources is essential.',
  },
  {
    id: 'q5',
    category: 'Internet Safety',
    question: 'Which password is the strongest for a school account?',
    options: ['123456', 'password', 'MyName2012', 'Sky!River#74Tree'],
    correctIndex: 3,
    explanation: 'Strong passwords combine uppercase, lowercase, numbers, and symbols and avoid personal info.',
  },
  {
    id: 'q6',
    category: 'Internet Safety',
    question: 'If someone sends a mean or threatening message online, what should you do?',
    options: [
      'Reply angrily',
      'Share your password to prove your identity',
      'Do not respond, save evidence, and tell a parent or teacher',
      'Forward it to everyone',
    ],
    correctIndex: 2,
    explanation: 'Reporting cyberbullying to a trusted adult helps keep you safe.',
  },
];

export default function InteractiveQuizGame() {
  const [customQuestions, setCustomQuestions] = useState<QuizQuestion[]>(() =>
    storageService.getItem<QuizQuestion[]>(STORAGE_KEYS.CUSTOM_QUIZ_C7, [])
  );
  const allQuestions = [...DEFAULT_QUESTIONS, ...customQuestions];

  const [mode, setMode] = useState<'play' | 'builder'>('play');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Builder state
  const [newQ, setNewQ] = useState('');
  const [newCat, setNewCat] = useState<QuizQuestion['category']>('Basic AI');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [explanation, setExplanation] = useState('');

  const q = allQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < allQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  const addCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const created: QuizQuestion = {
      id: `custom-${Date.now()}`,
      category: newCat,
      question: newQ,
      options: [opt0, opt1, opt2, opt3],
      correctIndex: correctIdx,
      explanation: explanation || 'Custom classroom question.',
    };
    const next = [...customQuestions, created];
    setCustomQuestions(next);
    storageService.setItem(STORAGE_KEYS.CUSTOM_QUIZ_C7, next);
    setNewQ('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setExplanation('');
    setMode('play');
    restart();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('play')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              mode === 'play'
                ? 'bg-electric-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            Play Quiz ({allQuestions.length} Questions)
          </button>
          <button
            type="button"
            onClick={() => setMode('builder')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold ${
              mode === 'builder'
                ? 'bg-violet-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Plus className="h-4 w-4" /> Custom Quiz Builder
          </button>
        </div>
        <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">
          Score: {score} / {allQuestions.length}
        </span>
      </div>

      {mode === 'builder' ? (
        <form
          onSubmit={addCustomQuestion}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Add a Custom Classroom Question
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Topic</label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as QuizQuestion['category'])}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option>Computer Fundamentals</option>
                <option>Basic AI</option>
                <option>Internet Safety</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Correct Option
              </label>
              <select
                value={correctIdx}
                onChange={(e) => setCorrectIdx(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Question *</label>
            <input
              type="text"
              required
              value={newQ}
              onChange={(e) => setNewQ(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: 'Option A *', val: opt0, set: setOpt0 },
              { label: 'Option B *', val: opt1, set: setOpt1 },
              { label: 'Option C *', val: opt2, set: setOpt2 },
              { label: 'Option D *', val: opt3, set: setOpt3 },
            ].map((o) => (
              <div key={o.label}>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">{o.label}</label>
                <input
                  type="text"
                  required
                  value={o.val}
                  onChange={(e) => o.set(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Explanation</label>
            <input
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            Save Question & Play
          </button>
        </form>
      ) : finished ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Quiz Complete!
          </h3>
          <p className="mt-2 text-lg font-semibold text-electric-600 dark:text-blue-400">
            Final Score: {score} / {allQuestions.length} (
            {Math.round((score / allQuestions.length) * 100)}%)
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            <RotateCcw className="h-4 w-4" /> Restart Quiz
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-electric-600 dark:bg-blue-950 dark:text-blue-300">
              {q.category}
            </span>
            <span>
              Question {currentIdx + 1} of {allQuestions.length}
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-electric-600 transition-all"
              style={{ width: `${((currentIdx + 1) / allQuestions.length) * 100}%` }}
            />
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
            {q.question}
          </h3>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === q.correctIndex;
              let style =
                'border-slate-200 bg-slate-50 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950';
              if (selectedOpt !== null) {
                if (isCorrect) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-200';
                } else if (isSelected) {
                  style = 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-200';
                }
              }

              return (
                <button
                  key={opt + idx}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${style}`}
                >
                  <span>{opt}</span>
                  {selectedOpt !== null && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  {selectedOpt !== null && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-600" />}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-blue-900 dark:bg-blue-950/40">
              <p className="text-sm text-slate-700 dark:text-slate-200">
                <strong>Explanation:</strong> {q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 rounded-xl bg-electric-600 px-5 py-2 text-sm font-semibold text-white hover:bg-electric-500"
              >
                {currentIdx + 1 < allQuestions.length ? 'Next Question' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
