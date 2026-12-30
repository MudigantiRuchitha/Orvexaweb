import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Plus, RotateCcw } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { STORAGE_KEYS, storageService } from '../../services/storage';

interface AutoQuestion {
  id: string;
  topic: 'Python' | 'AI & ML' | 'Data & Cyber';
  difficulty: 'Easy' | 'Medium';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTION_BANK: AutoQuestion[] = [
  {
    id: 'aq1',
    topic: 'Python',
    difficulty: 'Easy',
    question: 'What does len([10, 20, 30, 40]) return in Python?',
    options: ['3', '4', '40', 'Error'],
    correctIndex: 1,
    explanation: 'len() returns the number of elements in a list, which is 4.',
  },
  {
    id: 'aq2',
    topic: 'Python',
    difficulty: 'Medium',
    question: 'Which keyword is used to define a reusable function in Python?',
    options: ['func', 'define', 'def', 'function'],
    correctIndex: 2,
    explanation: 'In Python, functions are defined using the def keyword.',
  },
  {
    id: 'aq3',
    topic: 'AI & ML',
    difficulty: 'Easy',
    question: 'In supervised Machine Learning, what do we provide to the model during training?',
    options: ['Labeled examples', 'Only blank files', 'Random passwords', 'Hardware cables'],
    correctIndex: 0,
    explanation: 'Supervised ML learns patterns from labeled examples (inputs paired with known categories).',
  },
  {
    id: 'aq4',
    topic: 'AI & ML',
    difficulty: 'Medium',
    question: 'Why is source checking required when using Large Language Models (LLMs)?',
    options: [
      'LLMs cannot read English',
      'LLMs can generate plausible-sounding but incorrect facts',
      'LLMs only work offline',
      'LLMs delete textbooks',
    ],
    correctIndex: 1,
    explanation: 'LLMs predict likely text and can hallucinate facts, so verification is essential.',
  },
  {
    id: 'aq5',
    topic: 'Data & Cyber',
    difficulty: 'Easy',
    question: 'Which chart is best for comparing subject-wise average scores across classes?',
    options: ['Bar Chart', 'Audio Waveform', 'Scatter Plot only', 'Clock Diagram'],
    correctIndex: 0,
    explanation: 'Bar charts clearly compare categorical values such as subjects or classes.',
  },
  {
    id: 'aq6',
    topic: 'Data & Cyber',
    difficulty: 'Medium',
    question: 'What does Two-Factor Authentication (2FA) add to account security?',
    options: [
      'Removes the password',
      'A second verification step beyond just a password',
      'Shares the password publicly',
      'Doubles screen brightness',
    ],
    correctIndex: 1,
    explanation: '2FA protects accounts even if a password is guessed or leaked.',
  },
];

interface HistoryEntry {
  date: string;
  topic: string;
  score: number;
  total: number;
}

export default function AutomatedQuizApp() {
  const [customBank, setCustomBank] = useState<AutoQuestion[]>(() =>
    storageService.getItem<AutoQuestion[]>(STORAGE_KEYS.AUTO_QUIZ_CUSTOM, [])
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    storageService.getItem<HistoryEntry[]>(STORAGE_KEYS.AUTO_QUIZ_HISTORY, [])
  );

  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [phase, setPhase] = useState<'setup' | 'running' | 'results' | 'create'>('setup');

  const [quizQuestions, setQuizQuestions] = useState<AutoQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(90);

  // Create form
  const [cTopic, setCTopic] = useState<AutoQuestion['topic']>('Python');
  const [cDiff, setCDiff] = useState<AutoQuestion['difficulty']>('Easy');
  const [cQ, setCQ] = useState('');
  const [cOpts, setCOpts] = useState(['', '', '', '']);
  const [cCorrect, setCCorrect] = useState(0);
  const [cExp, setCExp] = useState('');

  const allQuestions = useMemo(() => [...QUESTION_BANK, ...customBank], [customBank]);

  const filteredPool = useMemo(
    () =>
      allQuestions.filter(
        (q) =>
          (topicFilter === 'All' || q.topic === topicFilter) &&
          (difficultyFilter === 'All' || q.difficulty === difficultyFilter)
      ),
    [allQuestions, topicFilter, difficultyFilter]
  );

  const finishQuiz = (finalAnswers = answers, qs = quizQuestions) => {
    const score = qs.reduce((acc, q, idx) => acc + (finalAnswers[idx] === q.correctIndex ? 1 : 0), 0);
    const entry: HistoryEntry = {
      date: new Date().toLocaleTimeString(),
      topic: topicFilter,
      score,
      total: qs.length,
    };
    const nextHist = [entry, ...history].slice(0, 8);
    setHistory(nextHist);
    storageService.setItem(STORAGE_KEYS.AUTO_QUIZ_HISTORY, nextHist);
    setPhase('results');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishQuiz();
      return;
    }
    const t = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startQuiz = () => {
    const pool = [...filteredPool].sort(() => Math.random() - 0.5);
    if (pool.length === 0) return;
    setQuizQuestions(pool);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(pool.length * 20);
    setPhase('running');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const q: AutoQuestion = {
      id: `cq-${Date.now()}`,
      topic: cTopic,
      difficulty: cDiff,
      question: cQ,
      options: [...cOpts],
      correctIndex: cCorrect,
      explanation: cExp || 'Custom Class 9 question.',
    };
    const next = [...customBank, q];
    setCustomBank(next);
    storageService.setItem(STORAGE_KEYS.AUTO_QUIZ_CUSTOM, next);
    setCQ('');
    setCOpts(['', '', '', '']);
    setCExp('');
    setPhase('setup');
  };

  if (phase === 'create') {
    return (
      <form
        onSubmit={handleAddQuestion}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">Create Automated Quiz Question</h3>
          <button type="button" onClick={() => setPhase('setup')} className="text-xs font-semibold text-slate-500">
            Cancel
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={cTopic}
            onChange={(e) => setCTopic(e.target.value as AutoQuestion['topic'])}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option>Python</option>
            <option>AI & ML</option>
            <option>Data & Cyber</option>
          </select>
          <select
            value={cDiff}
            onChange={(e) => setCDiff(e.target.value as AutoQuestion['difficulty'])}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option>Easy</option>
            <option>Medium</option>
          </select>
          <select
            value={cCorrect}
            onChange={(e) => setCCorrect(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value={0}>Correct: A</option>
            <option value={1}>Correct: B</option>
            <option value={2}>Correct: C</option>
            <option value={3}>Correct: D</option>
          </select>
        </div>
        <input
          type="text"
          required
          placeholder="Question text..."
          value={cQ}
          onChange={(e) => setCQ(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {cOpts.map((val, i) => (
            <input
              key={i}
              type="text"
              required
              placeholder={`Option ${String.fromCharCode(65 + i)}`}
              value={val}
              onChange={(e) => {
                const copy = [...cOpts];
                copy[i] = e.target.value;
                setCOpts(copy);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          ))}
        </div>
        <input
          type="text"
          placeholder="Explanation..."
          value={cExp}
          onChange={(e) => setCExp(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <button type="submit" className="rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white">
          Save to Question Bank
        </button>
      </form>
    );
  }

  if (phase === 'running') {
    const q = quizQuestions[currentIdx];
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-1.5">
            {quizQuestions.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentIdx(i)}
                className={`h-8 w-8 rounded-lg text-xs font-bold ${
                  i === currentIdx
                    ? 'bg-electric-600 text-white'
                    : answers[i] !== undefined
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-amber-600">
            <Clock className="h-4 w-4" /> {secondsLeft}s
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-semibold text-electric-600">
            {q.topic} • {q.difficulty}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
            {q.question}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {q.options.map((opt, idx) => (
              <button
                key={opt + idx}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: idx }))}
                className={`rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                  answers[currentIdx] === idx
                    ? 'border-electric-600 bg-blue-50 text-electric-700 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 hover:border-blue-300 dark:border-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold disabled:opacity-40"
            >
              Previous
            </button>
            {currentIdx + 1 < quizQuestions.length ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="rounded-xl bg-electric-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finishQuiz()}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const score = quizQuestions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
    const topicStats = ['Python', 'AI & ML', 'Data & Cyber'].map((tp) => {
      const subset = quizQuestions.filter((q) => q.topic === tp);
      const correct = subset.reduce((acc, q) => {
        const idx = quizQuestions.indexOf(q);
        return acc + (answers[idx] === q.correctIndex ? 1 : 0);
      }, 0);
      return { topic: tp, correct, total: subset.length };
    });

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Results Dashboard: {score} / {quizQuestions.length}
              </h3>
              <p className="text-sm text-slate-500">
                Accuracy: {Math.round((score / quizQuestions.length) * 100)}%
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <RotateCcw className="h-4 w-4" /> New Quiz
            </button>
          </div>

          <div className="mt-5 h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicStats}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                <XAxis dataKey="topic" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="correct" name="Correct" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="total" name="Total" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-3">
          {quizQuestions.map((q, i) => (
            <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="font-bold">
                {i + 1}. {q.question}
              </p>
              <p className="mt-1 text-xs">
                Your answer: <strong>{answers[i] !== undefined ? q.options[answers[i]] : 'Unanswered'}</strong> | Correct:{' '}
                <strong className="text-emerald-600">{q.options[q.correctIndex]}</strong>
              </p>
              <p className="mt-1 text-xs text-slate-500">{q.explanation}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold">Configure Automated Quiz</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Topic</label>
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="All">All Topics</option>
              <option value="Python">Python</option>
              <option value="AI & ML">AI & ML</option>
              <option value="Data & Cyber">Data & Cyber</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Difficulty</label>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
            </select>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Matching questions ready: <strong>{filteredPool.length}</strong> (randomized on start)
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={filteredPool.length === 0}
            onClick={startQuiz}
            className="rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500 disabled:opacity-40"
          >
            Start Timed Quiz
          </button>
          <button
            type="button"
            onClick={() => setPhase('create')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold dark:border-slate-700"
          >
            <Plus className="h-4 w-4" /> Add Question
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold">Local Result History</h3>
        {history.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">Complete a quiz to see local attempt history.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-xs">
            {history.map((h, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950"
              >
                <span>
                  {h.topic} ({h.date})
                </span>
                <span className="font-mono font-bold text-electric-600">
                  {h.score}/{h.total}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
