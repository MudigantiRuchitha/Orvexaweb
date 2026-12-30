import React, { useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { STORAGE_KEYS, storageService } from '../../services/storage';

interface StudentRow {
  id: string;
  student: string;
  grade: 'Class 7' | 'Class 8' | 'Class 9';
  coding: number;
  aiLiteracy: number;
  dataProject: number;
}

const DEFAULT_DATASET: StudentRow[] = [
  { id: '1', student: 'Aarav (Demo)', grade: 'Class 9', coding: 88, aiLiteracy: 92, dataProject: 85 },
  { id: '2', student: 'Diya (Demo)', grade: 'Class 9', coding: 94, aiLiteracy: 89, dataProject: 91 },
  { id: '3', student: 'Ishaan (Demo)', grade: 'Class 8', coding: 76, aiLiteracy: 84, dataProject: 79 },
  { id: '4', student: 'Meera (Demo)', grade: 'Class 8', coding: 82, aiLiteracy: 88, dataProject: 84 },
  { id: '5', student: 'Rohan (Demo)', grade: 'Class 7', coding: 72, aiLiteracy: 80, dataProject: 75 },
  { id: '6', student: 'Sana (Demo)', grade: 'Class 7', coding: 85, aiLiteracy: 87, dataProject: 82 },
];

const PIE_COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#0ea5e9', '#ec4899'];

export default function DataVisualizationDashboard() {
  const [rows, setRows] = useState<StudentRow[]>(() =>
    storageService.getItem<StudentRow[]>(STORAGE_KEYS.DATA_DASHBOARD_ROWS, DEFAULT_DATASET)
  );
  const [gradeFilter, setGradeFilter] = useState<string>('All');
  const [metric, setMetric] = useState<'coding' | 'aiLiteracy' | 'dataProject'>('coding');
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  const chartBoxRef = useRef<HTMLDivElement>(null);

  const updateRows = (next: StudentRow[]) => {
    setRows(next);
    storageService.setItem(STORAGE_KEYS.DATA_DASHBOARD_ROWS, next);
  };

  const filtered = useMemo(
    () => rows.filter((r) => gradeFilter === 'All' || r.grade === gradeFilter),
    [rows, gradeFilter]
  );

  const stats = useMemo(() => {
    if (filtered.length === 0) return { avg: 0, min: 0, max: 0 };
    const vals = filtered.map((r) => r[metric]);
    const sum = vals.reduce((a, b) => a + b, 0);
    return {
      avg: Number((sum / vals.length).toFixed(1)),
      min: Math.min(...vals),
      max: Math.max(...vals),
    };
  }, [filtered, metric]);

  const addRow = () => {
    const next: StudentRow = {
      id: `r-${Date.now()}`,
      student: `Student ${rows.length + 1} (Demo)`,
      grade: 'Class 9',
      coding: 80,
      aiLiteracy: 80,
      dataProject: 80,
    };
    updateRows([...rows, next]);
  };

  const editCell = (id: string, patch: Partial<StudentRow>) => {
    updateRows(
      rows.map((r) => {
        if (r.id !== id) return r;
        const updated = { ...r, ...patch };
        updated.coding = Math.max(0, Math.min(100, Number(updated.coding) || 0));
        updated.aiLiteracy = Math.max(0, Math.min(100, Number(updated.aiLiteracy) || 0));
        updated.dataProject = Math.max(0, Math.min(100, Number(updated.dataProject) || 0));
        return updated;
      })
    );
  };

  const deleteRow = (id: string) => {
    if (rows.length <= 1) return;
    updateRows(rows.filter((r) => r.id !== id));
  };

  const exportCsv = () => {
    const header = 'Student,Grade,Coding,AI_Literacy,Data_Project';
    const body = rows.map((r) => `${r.student},${r.grade},${r.coding},${r.aiLiteracy},${r.dataProject}`);
    const blob = new Blob([[header, ...body].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orvexa-student-performance-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importCsv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const lines = text.split(/\r?\n/).slice(1).filter(Boolean);
      const parsed: StudentRow[] = lines.map((line, idx) => {
        const [student, grade, coding, aiLiteracy, dataProject] = line.split(',');
        const g = grade === 'Class 7' || grade === 'Class 8' ? grade : 'Class 9';
        return {
          id: `csv-${Date.now()}-${idx}`,
          student: (student || `Student ${idx + 1}`).trim(),
          grade: g,
          coding: Math.max(0, Math.min(100, Number(coding) || 0)),
          aiLiteracy: Math.max(0, Math.min(100, Number(aiLiteracy) || 0)),
          dataProject: Math.max(0, Math.min(100, Number(dataProject) || 0)),
        };
      });
      if (parsed.length > 0) updateRows(parsed);
    };
    reader.readAsText(file);
  };

  const downloadChartPng = async () => {
    if (!chartBoxRef.current) return;
    const dataUrl = await toPng(chartBoxRef.current, { backgroundColor: '#ffffff' });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `orvexa-${chartType}-chart.png`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Controls & KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500">Average ({metric})</p>
          <p className="font-display text-2xl font-bold text-electric-600">{stats.avg}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500">Minimum</p>
          <p className="font-display text-2xl font-bold text-amber-600">{stats.min}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500">Maximum</p>
          <p className="font-display text-2xl font-bold text-emerald-600">{stats.max}</p>
        </div>
      </div>

      {/* Chart Area */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="All">All Classes</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
            </select>
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value as typeof metric)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="coding">Coding Score</option>
              <option value="aiLiteracy">AI Literacy</option>
              <option value="dataProject">Data Project</option>
            </select>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value as typeof chartType)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="bar">Bar Chart</option>
              <option value="line">Line Chart</option>
              <option value="pie">Pie Chart</option>
            </select>
          </div>

          <button
            type="button"
            onClick={downloadChartPng}
            className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-electric-500"
          >
            <Download className="h-3.5 w-3.5" /> Download Chart PNG
          </button>
        </div>

        <div ref={chartBoxRef} className="h-72 w-full rounded-xl bg-white p-2 dark:bg-slate-900">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                <XAxis dataKey="student" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey={metric} fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : chartType === 'line' ? (
              <LineChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                <XAxis dataKey="student" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey={metric} stroke="#7c3aed" strokeWidth={3} />
              </LineChart>
            ) : (
              <PieChart>
                <Tooltip />
                <Pie data={filtered} dataKey={metric} nameKey="student" outerRadius={105} label>
                  {filtered.map((entry, idx) => (
                    <Cell key={entry.id} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Editable Dataset Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold">
            Editable Fictional Student Dataset
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add Row
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700">
              <Upload className="h-3.5 w-3.5" /> Import CSV
              <input type="file" accept=".csv" onChange={importCsv} className="hidden" />
            </label>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={() => updateRows(DEFAULT_DATASET)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Class</th>
                <th className="py-2 pr-3">Coding</th>
                <th className="py-2 pr-3">AI Literacy</th>
                <th className="py-2 pr-3">Data Project</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-2 pr-3">
                    <input
                      type="text"
                      value={r.student}
                      onChange={(e) => editCell(r.id, { student: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-transparent px-2 py-1 dark:border-slate-700"
                    />
                  </td>
                  <td className="py-2 pr-3">
                    <select
                      value={r.grade}
                      onChange={(e) => editCell(r.id, { grade: e.target.value as StudentRow['grade'] })}
                      className="rounded-lg border border-slate-200 bg-transparent px-2 py-1 dark:border-slate-700"
                    >
                      <option>Class 7</option>
                      <option>Class 8</option>
                      <option>Class 9</option>
                    </select>
                  </td>
                  <td className="py-2 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={r.coding}
                      onChange={(e) => editCell(r.id, { coding: Number(e.target.value) })}
                      className="w-16 rounded-lg border border-slate-200 bg-transparent px-2 py-1 font-mono dark:border-slate-700"
                    />
                  </td>
                  <td className="py-2 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={r.aiLiteracy}
                      onChange={(e) => editCell(r.id, { aiLiteracy: Number(e.target.value) })}
                      className="w-16 rounded-lg border border-slate-200 bg-transparent px-2 py-1 font-mono dark:border-slate-700"
                    />
                  </td>
                  <td className="py-2 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={r.dataProject}
                      onChange={(e) => editCell(r.id, { dataProject: Number(e.target.value) })}
                      className="w-16 rounded-lg border border-slate-200 bg-transparent px-2 py-1 font-mono dark:border-slate-700"
                    />
                  </td>
                  <td className="py-2">
                    <button
                      type="button"
                      onClick={() => deleteRow(r.id)}
                      aria-label="Delete row"
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
