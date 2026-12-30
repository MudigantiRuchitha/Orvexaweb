import { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import { Download, Plus, Trash2 } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface SubjectRow {
  id: string;
  name: string;
  marks: number;
  maxMarks: number;
}

const INITIAL_SUBJECTS: SubjectRow[] = [
  { id: 's1', name: 'Mathematics', marks: 86, maxMarks: 100 },
  { id: 's2', name: 'Science', marks: 78, maxMarks: 100 },
  { id: 's3', name: 'English', marks: 82, maxMarks: 100 },
  { id: 's4', name: 'Computer & AI', marks: 91, maxMarks: 100 },
];

export default function StudentMarksCalculator() {
  const [studentName, setStudentName] = useState('Karthik Rao (Sample Student)');
  const [passPercentRule, setPassPercentRule] = useState(40);
  const [subjects, setSubjects] = useState<SubjectRow[]>(INITIAL_SUBJECTS);
  const [showPython, setShowPython] = useState(true);

  const stats = useMemo(() => {
    const total = subjects.reduce((acc, s) => acc + s.marks, 0);
    const maxTotal = subjects.reduce((acc, s) => acc + s.maxMarks, 0);
    const pct = maxTotal > 0 ? Number(((total / maxTotal) * 100).toFixed(2)) : 0;
    const allSubjectsPassed = subjects.every((s) =>
      s.maxMarks > 0 ? (s.marks / s.maxMarks) * 100 >= passPercentRule : false
    );
    const passed = pct >= passPercentRule && allSubjectsPassed && subjects.length > 0;
    const grade =
      pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= passPercentRule ? 'D' : 'Needs Practice';
    return { total, maxTotal, pct, passed, grade };
  }, [subjects, passPercentRule]);

  const [pythonCode, setPythonCode] = useState('');
  const generatedPython = useMemo(() => {
    const listStr = subjects.map((s) => `    ("${s.name}", ${s.marks}, ${s.maxMarks})`).join(',\n');
    return `# Student Marks Calculator (Class 9 Python)
subjects = [
${listStr}
]
pass_rule = ${passPercentRule}

total = sum(m for _, m, _ in subjects)
max_total = sum(mx for _, _, mx in subjects)
percentage = round((total / max_total) * 100, 2) if max_total else 0
passed = percentage >= pass_rule and all((m / mx) * 100 >= pass_rule for _, m, mx in subjects)

print("Student:", "${studentName}")
print(f"Total: {total}/{max_total} ({percentage}%)")
print("Result:", "PASS" if passed else "FAIL")`;
  }, [subjects, passPercentRule, studentName]);

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: `s-${Date.now()}`, name: `Subject ${prev.length + 1}`, marks: 75, maxMarks: 100 },
    ]);
  };

  const updateSubject = (id: string, patch: Partial<SubjectRow>) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = { ...s, ...patch };
        next.maxMarks = Math.max(1, next.maxMarks);
        next.marks = Math.max(0, Math.min(next.maxMarks, next.marks));
        return next;
      })
    );
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const downloadReport = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Orvexa Demo — Sample Student Marks Report', 14, 20);
    doc.setFontSize(11);
    doc.text(`Student: ${studentName} (Fictional Sample)`, 14, 30);
    doc.text(`Pass Threshold Rule: ${passPercentRule}% per subject & overall`, 14, 37);

    let y = 50;
    subjects.forEach((s) => {
      doc.text(`${s.name}: ${s.marks} / ${s.maxMarks}`, 14, y);
      y += 8;
    });
    y += 6;
    doc.setFontSize(12);
    doc.text(`Total: ${stats.total} / ${stats.maxTotal} (${stats.pct}%)`, 14, y);
    doc.text(`Illustrative Grade: ${stats.grade} | Status: ${stats.passed ? 'PASS' : 'NEEDS PRACTICE'}`, 14, y + 8);
    doc.save('sample-student-marks-report.pdf');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Input Table */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Sample Student Name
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
                Demo Pass Rule ({passPercentRule}%)
              </label>
              <input
                type="range"
                min={30}
                max={60}
                value={passPercentRule}
                onChange={(e) => setPassPercentRule(Number(e.target.value))}
                className="mt-3 w-full accent-electric-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Subjects & Marks
              </span>
              <button
                type="button"
                onClick={addSubject}
                className="inline-flex items-center gap-1 rounded-lg bg-electric-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-electric-500"
              >
                <Plus className="h-3.5 w-3.5" /> Add Subject
              </button>
            </div>

            {subjects.map((s) => (
              <div key={s.id} className="grid grid-cols-12 items-center gap-2">
                <input
                  type="text"
                  value={s.name}
                  onChange={(e) => updateSubject(s.id, { name: e.target.value })}
                  className="col-span-5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
                <input
                  type="number"
                  min={0}
                  max={s.maxMarks}
                  value={s.marks}
                  onChange={(e) => updateSubject(s.id, { marks: Number(e.target.value) })}
                  className="col-span-3 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={s.maxMarks}
                  onChange={(e) => updateSubject(s.id, { maxMarks: Number(e.target.value) })}
                  className="col-span-3 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
                <button
                  type="button"
                  onClick={() => removeSubject(s.id)}
                  aria-label="Remove subject"
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={downloadReport}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-electric-600"
          >
            <Download className="h-4 w-4" /> Download Sample Result Report (PDF)
          </button>
        </div>

        {/* Summary & Chart */}
        <div className="space-y-5 lg:col-span-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Total</p>
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {stats.total}/{stats.maxTotal}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Percentage</p>
              <p className="font-display text-xl font-bold text-electric-600 dark:text-blue-400">
                {stats.pct}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Grade (Demo)</p>
              <p className="font-display text-xl font-bold text-violet-600 dark:text-violet-400">
                {stats.grade}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500">Status</p>
              <p className={`font-display text-lg font-bold ${stats.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stats.passed ? 'PASS' : 'FAIL'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 font-display text-sm font-bold text-slate-900 dark:text-white">
              Subject-Wise Performance Chart
            </h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjects}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="marks" name="Marks" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Corresponding Editable Python Code */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Corresponding Editable Python Code
          </h3>
          <button
            type="button"
            onClick={() => setShowPython((v) => !v)}
            className="text-xs font-semibold text-electric-600"
          >
            {showPython ? 'Hide Code' : 'Show Code'}
          </button>
        </div>
        {showPython && (
          <textarea
            rows={10}
            value={pythonCode || generatedPython}
            onChange={(e) => setPythonCode(e.target.value)}
            className="mt-3 w-full rounded-xl bg-navy-950 p-4 font-mono text-xs leading-relaxed text-emerald-300"
          />
        )}
      </div>
    </div>
  );
}
