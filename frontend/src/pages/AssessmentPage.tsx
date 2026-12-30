import { useMemo, useState } from 'react';
import { Award, Download, RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { PROGRAMME_OVERVIEW } from '../data/syllabus';
import { storageService } from '../services/storage';

interface ScoresState {
  practical: number;
  monthly: number;
  codingAi: number;
  finalProject: number;
  participation: number;
}

const DEFAULT_SCORES: ScoresState = {
  practical: 22,
  monthly: 17,
  codingAi: 18,
  finalProject: 22,
  participation: 9,
};

export default function AssessmentPage() {
  const [studentName, setStudentName] = useState('Aarav Sharma (Sample Student)');
  const [classLabel, setClassLabel] = useState('Class 8');
  const [scores, setScores] = useState<ScoresState>(() => {
    const saved = storageService.getProgress().assessmentSaved;
    return saved ?? DEFAULT_SCORES;
  });

  const updateScore = (key: keyof ScoresState, max: number, raw: string) => {
    const parsed = Number(raw);
    const clamped = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(max, Math.round(parsed)));
    const next = { ...scores, [key]: clamped };
    setScores(next);
    const prog = storageService.getProgress();
    prog.assessmentSaved = next;
    storageService.saveProgress(prog);
  };

  const total = useMemo(
    () =>
      scores.practical +
      scores.monthly +
      scores.codingAi +
      scores.finalProject +
      scores.participation,
    [scores]
  );

  const recognition = useMemo(() => {
    if (total >= 90) return { label: 'AI & Technology Excellence', badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' };
    if (total >= 75) return { label: 'Outstanding Achievement', badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' };
    if (total >= 60) return { label: 'Successful Completion', badge: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300' };
    return { label: 'Additional practice and reassessment', badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' };
  }, [total]);

  const chartData = PROGRAMME_OVERVIEW.assessmentFramework.map((item) => ({
    name: item.component.split(' ')[0],
    score: scores[item.key],
    max: item.maxMarks,
  }));

  const downloadCertificatePng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 1200, 840);

    // Outer navy border
    ctx.strokeStyle = '#0b1b3a';
    ctx.lineWidth = 18;
    ctx.strokeRect(30, 30, 1140, 780);

    // Inner electric blue border
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.strokeRect(52, 52, 1096, 736);

    // Watermark
    ctx.save();
    ctx.translate(600, 440);
    ctx.rotate(-0.25);
    ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
    ctx.font = 'bold 64px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEMONSTRATION PREVIEW', 0, 0);
    ctx.restore();

    ctx.fillStyle = '#0b1b3a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('ORVEXA TECHNOLOGIES', 600, 130);

    ctx.fillStyle = '#2563eb';
    ctx.font = '600 18px sans-serif';
    ctx.fillText('FUTURE SKILLS EDUCATION PROGRAMME', 600, 165);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('Sample Certificate Preview', 600, 245);

    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText('This demonstration preview recognizes', 600, 310);

    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(studentName || 'Sample Student', 600, 375);

    ctx.fillStyle = '#334155';
    ctx.font = '22px sans-serif';
    ctx.fillText(
      `for ${classLabel} • Total Score: ${total} / 100`,
      600,
      435
    );

    ctx.fillStyle = '#6d28d9';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`Recognition Level: ${recognition.label}`, 600, 495);

    ctx.fillStyle = '#64748b';
    ctx.font = '16px sans-serif';
    ctx.fillText(
      'Note: Sample demonstration certificate only. Not an accredited board credential.',
      600,
      735
    );

    const link = document.createElement('a');
    link.download = 'orvexa-sample-certificate-preview.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <>
      <SeoHead
        title="Assessment Framework"
        description="Interactive 100-mark assessment calculator, performance chart, and demonstration certificate preview."
      />
      <PageHeader
        badge="100-Mark Evaluation"
        title="Assessment Framework & Certificate Calculator"
        subtitle="Test the official 5-component evaluation rubric from the Orvexa Technologies syllabus."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Calculator Inputs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Marks Entry (Fictional / Demo Student)
              </h2>
              <button
                type="button"
                onClick={() => setScores(DEFAULT_SCORES)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Student Name (Demo)
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Class
                </label>
                <select
                  value={classLabel}
                  onChange={(e) => setClassLabel(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option>Class 7</option>
                  <option>Class 8</option>
                  <option>Class 9</option>
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {PROGRAMME_OVERVIEW.assessmentFramework.map((item) => (
                <div key={item.key}>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor={`score-${item.key}`}
                      className="font-medium text-slate-700 dark:text-slate-200"
                    >
                      {item.component}
                    </label>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {scores[item.key]} / {item.maxMarks}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <input
                      id={`score-${item.key}`}
                      type="range"
                      min={0}
                      max={item.maxMarks}
                      value={scores[item.key]}
                      onChange={(e) => updateScore(item.key, item.maxMarks, e.target.value)}
                      className="w-full accent-electric-600"
                    />
                    <input
                      type="number"
                      min={0}
                      max={item.maxMarks}
                      value={scores[item.key]}
                      onChange={(e) => updateScore(item.key, item.maxMarks, e.target.value)}
                      className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Results & Chart */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Total Assessment Score
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-navy-900 dark:text-white">
                    {total} <span className="text-lg font-medium text-slate-400">/ 100</span>
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold ${recognition.badge}`}>
                  <Award className="h-4 w-4" />
                  {recognition.label}
                </span>
              </div>

              <div className="mt-6 h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 25]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="score" name="Scored Marks" fill="#2563eb" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="max" name="Max Marks" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sample Certificate Preview */}
            <div className="rounded-2xl border-2 border-navy-900 bg-gradient-to-br from-slate-50 to-blue-50/60 p-6 text-center dark:border-blue-500/40 dark:from-navy-950 dark:to-navy-900">
              <span className="inline-block rounded-full bg-amber-200/80 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                Demonstration Preview Only
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-navy-900 dark:text-white">
                ORVEXA TECHNOLOGIES
              </h3>
              <p className="text-xs font-semibold tracking-wider text-electric-600 dark:text-blue-400">
                FUTURE SKILLS EDUCATION PROGRAMME
              </p>
              <p className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                {studentName || 'Sample Student'}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {classLabel} • Score: {total}/100 • {recognition.label}
              </p>
              <button
                type="button"
                onClick={downloadCertificatePng}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-electric-600"
              >
                <Download className="h-4 w-4" />
                Download Sample Certificate Preview (PNG)
              </button>
            </div>
          </div>
        </div>

        {/* Recognition Tiers */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Suggested Certificate Recognition Levels
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMME_OVERVIEW.recognitionLevels.map((tier) => (
              <div
                key={tier.range}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <p className="font-mono text-sm font-bold text-electric-600 dark:text-blue-400">
                  {tier.range} Marks
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {tier.title}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
