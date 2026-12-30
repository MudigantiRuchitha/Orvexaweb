import { useMemo, useState } from 'react';
import { Check, Copy, Sparkles, Wand2 } from 'lucide-react';
import { SimulationBanner } from '../../components/SimulationBanner';

const ROLES = [
  'Friendly Science Teacher',
  'Python Coding Mentor',
  'Study Notes Summarizer',
  'School Debate Coach',
];

const FORMATS = [
  '5 Bullet Points',
  'Step-by-Step Guide',
  'Comparison Table',
  '3 Short Paragraphs + Quiz Question',
];

export default function PromptEngineeringLab() {
  const [vaguePrompt, setVaguePrompt] = useState('Explain photosynthesis');
  const [role, setRole] = useState(ROLES[0]);
  const [context, setContext] = useState('Class 8 student preparing for a school science quiz');
  const [instructions, setInstructions] = useState(
    'Explain how plants convert sunlight, water, and carbon dioxide into glucose and oxygen.'
  );
  const [constraints, setConstraints] = useState(
    'Use simple words, avoid university jargon, and include one real-life leaf example.'
  );
  const [outputFormat, setOutputFormat] = useState(FORMATS[0]);
  const [copied, setCopied] = useState(false);

  // Rule-based quality evaluation
  const evaluation = useMemo(() => {
    const checks = [
      { label: 'AI Role defined', passed: role.trim().length > 3, points: 20 },
      { label: 'Student/grade context provided', passed: context.trim().length >= 12, points: 20 },
      { label: 'Clear specific instructions', passed: instructions.trim().length >= 20, points: 25 },
      { label: 'Constraints / boundaries set', passed: constraints.trim().length >= 12, points: 20 },
      { label: 'Output format specified', passed: outputFormat.trim().length > 3, points: 15 },
    ];
    const score = checks.reduce((acc, c) => acc + (c.passed ? c.points : 0), 0);
    const vagueScore = vaguePrompt.trim().split(/\s+/).length >= 8 ? 40 : 20;

    const suggestions: string[] = [];
    if (!checks[1].passed) suggestions.push('Add audience context (e.g., "for a Class 8 student").');
    if (!checks[2].passed) suggestions.push('Make your instructions more specific about what to cover.');
    if (!checks[3].passed) suggestions.push('Add constraints like word count, tone, or things to avoid.');

    return { checks, score, vagueScore, suggestions };
  }, [role, context, instructions, constraints, outputFormat, vaguePrompt]);

  const structuredPrompt = useMemo(() => {
    return [
      `Role: Act as a ${role}.`,
      `Context: The audience is a ${context || 'school student'}.`,
      `Task: ${instructions || vaguePrompt}`,
      `Constraints: ${constraints || 'Keep it accurate and age-appropriate.'}`,
      `Output Format: Present the answer as ${outputFormat}.`,
    ].join('\n');
  }, [role, context, instructions, constraints, outputFormat, vaguePrompt]);

  const simulatedAfterResponse = useMemo(() => {
    return [
      `[Simulated Educational Output — ${role} | Format: ${outputFormat}]`,
      `Tailored for: ${context || 'School student'}`,
      '',
      `• Core Idea: ${instructions || vaguePrompt}`,
      `• Applied Constraint: ${constraints || 'Simple, age-appropriate language'}`,
      '• Verification Tip: Cross-check key definitions and formulas with your school textbook.',
    ].join('\n');
  }, [role, outputFormat, context, instructions, vaguePrompt, constraints]);

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(structuredPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <SimulationBanner
        label="Rule-Based Educational Simulation"
        message="Prompt quality scores and sample responses below are computed using transparent, rule-based educational templates — no external AI API is called."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Builder Form */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Structured Prompt Builder
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Vague Starting Prompt (Before)
            </label>
            <input
              type="text"
              value={vaguePrompt}
              onChange={(e) => setVaguePrompt(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                AI Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                {ROLES.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Output Format
              </label>
              <select
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                {FORMATS.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Context (Who is this for?)
            </label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Clear Instructions
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Constraints (Tone, length, boundaries)
            </label>
            <textarea
              rows={2}
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        {/* Quality Evaluation & Before/After */}
        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-electric-600" />
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Rule-Based Quality Score
                </h3>
              </div>
              <span className="font-display text-2xl font-extrabold text-electric-600 dark:text-blue-400">
                {evaluation.score} / 100
              </span>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {evaluation.checks.map((c) => (
                <div
                  key={c.label}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium ${
                    c.passed
                      ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <span>{c.label}</span>
                  <span>{c.passed ? `+${c.points}` : '0'}</span>
                </div>
              ))}
            </div>

            {evaluation.suggestions.length > 0 && (
              <div className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <strong>Suggestions:</strong> {evaluation.suggestions.join(' ')}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Generated Improved Prompt (After)
              </span>
              <button
                type="button"
                onClick={copyPrompt}
                className="inline-flex items-center gap-1.5 rounded-lg bg-electric-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-electric-500"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-navy-950 p-4 font-mono text-xs leading-relaxed text-blue-100">
              {structuredPrompt}
            </pre>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
                <p className="font-bold text-rose-600">Before (Score: {evaluation.vagueScore}/100)</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">
                  “{vaguePrompt}” — Too broad; AI may give college-level detail or an unhelpful format.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs dark:border-emerald-900 dark:bg-emerald-950/30">
                <p className="flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" /> Simulated After Preview
                </p>
                <pre className="mt-1 whitespace-pre-wrap font-sans text-slate-700 dark:text-slate-200">
                  {simulatedAfterResponse}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
