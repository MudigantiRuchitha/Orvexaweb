import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Cpu,
  Download,
  Globe,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Trophy,
  Type,
} from 'lucide-react';

interface PosterElement {
  id: string;
  kind: 'text' | 'shape' | 'icon';
  text?: string;
  shape?: 'circle' | 'rect' | 'pill';
  iconName?: 'cpu' | 'book' | 'globe' | 'trophy' | 'sparkles';
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // px for font or icon/shape size
  color: string;
  bold?: boolean;
}

interface PosterTemplate {
  id: string;
  name: string;
  bg: string;
  elements: PosterElement[];
}

const TEMPLATES: PosterTemplate[] = [
  {
    id: 'self-intro',
    name: 'Student Self-Introduction',
    bg: '#0b1b3a',
    elements: [
      { id: 't1', kind: 'shape', shape: 'circle', x: 82, y: 18, size: 90, color: '#2563eb' },
      { id: 't2', kind: 'icon', iconName: 'cpu', x: 16, y: 16, size: 42, color: '#60a5fa' },
      { id: 't3', kind: 'text', text: 'HELLO! I AM ANANYA REDDY', x: 50, y: 34, size: 26, color: '#ffffff', bold: true },
      { id: 't4', kind: 'text', text: 'Class 7-B • Future Skills Lab', x: 50, y: 46, size: 16, color: '#93c5fd', bold: false },
      { id: 't5', kind: 'text', text: 'Exploring Scratch Coding, Posters & AI Safety', x: 50, y: 62, size: 15, color: '#e2e8f0', bold: false },
      { id: 't6', kind: 'text', text: 'Orvexa Technologies Classroom Poster', x: 50, y: 86, size: 13, color: '#a78bfa', bold: true },
    ],
  },
  {
    id: 'classroom-rules',
    name: 'Computer Lab Rules',
    bg: '#1e293b',
    elements: [
      { id: 'r1', kind: 'icon', iconName: 'book', x: 18, y: 15, size: 40, color: '#38bdf8' },
      { id: 'r2', kind: 'text', text: 'SMART COMPUTER LAB RULES', x: 54, y: 16, size: 24, color: '#f8fafc', bold: true },
      { id: 'r3', kind: 'text', text: '1. Keep passwords private & never share personal info', x: 50, y: 38, size: 15, color: '#e2e8f0' },
      { id: 'r4', kind: 'text', text: '2. Save files neatly inside your Class folder', x: 50, y: 52, size: 15, color: '#e2e8f0' },
      { id: 'r5', kind: 'text', text: '3. Verify facts before trusting online answers', x: 50, y: 66, size: 15, color: '#e2e8f0' },
      { id: 'r6', kind: 'icon', iconName: 'trophy', x: 50, y: 84, size: 38, color: '#fbbf24' },
    ],
  },
  {
    id: 'science-club',
    name: 'AI & Coding Showcase',
    bg: '#311042',
    elements: [
      { id: 's1', kind: 'shape', shape: 'pill', x: 50, y: 20, size: 120, color: '#7c3aed' },
      { id: 's2', kind: 'text', text: 'CLASS 7 TECH SHOWCASE', x: 50, y: 20, size: 22, color: '#ffffff', bold: true },
      { id: 's3', kind: 'icon', iconName: 'sparkles', x: 50, y: 45, size: 52, color: '#c4b5fd' },
      { id: 's4', kind: 'text', text: 'Created by: Rohan Verma (Sample Student)', x: 50, y: 68, size: 16, color: '#f1f5f9' },
      { id: 's5', kind: 'text', text: 'Topic: How Computers & AI Help Everyday Life', x: 50, y: 80, size: 14, color: '#ddd6fe' },
    ],
  },
];

const BG_PRESETS = ['#0b1b3a', '#1e293b', '#311042', '#064e3b', '#1d4ed8', '#f8fafc'];

export default function DigitalPosterMaker() {
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const [bgColor, setBgColor] = useState(TEMPLATES[0].bg);
  const [elements, setElements] = useState<PosterElement[]>(TEMPLATES[0].elements);
  const [selectedId, setSelectedId] = useState<string | null>(TEMPLATES[0].elements[2].id);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string } | null>(null);

  const selected = elements.find((el) => el.id === selectedId) ?? null;

  const applyTemplate = (id: string) => {
    const tpl = TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    setTemplateId(tpl.id);
    setBgColor(tpl.bg);
    setElements(tpl.elements.map((e) => ({ ...e })));
    setSelectedId(tpl.elements[0]?.id ?? null);
  };

  const updateSelected = (patch: Partial<PosterElement>) => {
    if (!selectedId) return;
    setElements((prev) => prev.map((el) => (el.id === selectedId ? { ...el, ...patch } : el)));
  };

  const addElement = (kind: PosterElement['kind']) => {
    const id = `el-${Date.now()}`;
    const newEl: PosterElement =
      kind === 'text'
        ? { id, kind: 'text', text: 'New Poster Text', x: 50, y: 50, size: 20, color: bgColor === '#f8fafc' ? '#0f172a' : '#ffffff', bold: true }
        : kind === 'shape'
        ? { id, kind: 'shape', shape: 'circle', x: 50, y: 50, size: 64, color: '#3b82f6' }
        : { id, kind: 'icon', iconName: 'globe', x: 50, y: 50, size: 42, color: '#38bdf8' };
    setElements((prev) => [...prev, newEl]);
    setSelectedId(id);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setElements((prev) => prev.filter((e) => e.id !== selectedId));
    setSelectedId(null);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    const targetId = dragRef.current.id;
    setElements((prev) => prev.map((el) => (el.id === targetId ? { ...el, x: Math.round(x), y: Math.round(y) } : el)));
  };

  const downloadPng = () => {
    const canvas = document.createElement('canvas');
    const W = 900;
    const H = 640;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative frame
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    elements.forEach((el) => {
      const px = (el.x / 100) * W;
      const py = (el.y / 100) * H;
      ctx.fillStyle = el.color;
      ctx.strokeStyle = el.color;

      if (el.kind === 'shape') {
        const s = el.size * 1.4;
        if (el.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(px, py, s / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (el.shape === 'pill') {
          ctx.beginPath();
          ctx.roundRect(px - s * 1.2, py - 28, s * 2.4, 56, 28);
          ctx.fill();
        } else {
          ctx.fillRect(px - s / 2, py - s / 2, s, s);
        }
      } else if (el.kind === 'icon') {
        ctx.font = `bold ${Math.round(el.size * 1.3)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const symbol =
          el.iconName === 'cpu' ? '⚙' : el.iconName === 'book' ? '📘' : el.iconName === 'globe' ? '🌐' : el.iconName === 'trophy' ? '🏆' : '✦';
        ctx.fillText(symbol, px, py);
      } else if (el.kind === 'text' && el.text) {
        ctx.font = `${el.bold ? 'bold ' : ''}${Math.round(el.size * 1.4)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.text, px, py);
      }
    });

    const link = document.createElement('a');
    link.download = `orvexa-poster-${templateId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const renderIcon = (name?: PosterElement['iconName'], size = 36, color = '#fff') => {
    const props = { style: { width: size, height: size, color } };
    switch (name) {
      case 'cpu':
        return <Cpu {...props} />;
      case 'book':
        return <BookOpen {...props} />;
      case 'globe':
        return <Globe {...props} />;
      case 'trophy':
        return <Trophy {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls Panel */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Poster Template
          </label>
          <select
            value={templateId}
            onChange={(e) => applyTemplate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2. Background Colour
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {BG_PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setBgColor(c)}
                aria-label={`Set background ${c}`}
                className={`h-7 w-7 rounded-full border-2 ${
                  bgColor === c ? 'border-electric-500 scale-110' : 'border-slate-300'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              aria-label="Custom background colour"
              className="h-7 w-9 cursor-pointer rounded border border-slate-300 bg-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            3. Add Elements
          </label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => addElement('text')}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950"
            >
              <Type className="h-3.5 w-3.5" /> Text
            </button>
            <button
              type="button"
              onClick={() => addElement('shape')}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950"
            >
              <Plus className="h-3.5 w-3.5" /> Shape
            </button>
            <button
              type="button"
              onClick={() => addElement('icon')}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950"
            >
              <Sparkles className="h-3.5 w-3.5" /> Icon
            </button>
          </div>
        </div>

        {selected && (
          <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 dark:border-blue-900 dark:bg-blue-950/30">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Edit Selected ({selected.kind})
              </span>
              <button
                type="button"
                onClick={deleteSelected}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>

            {selected.kind === 'text' && (
              <input
                type="text"
                value={selected.text ?? ''}
                onChange={(e) => updateSelected({ text: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            )}

            {selected.kind === 'shape' && (
              <select
                value={selected.shape}
                onChange={(e) => updateSelected({ shape: e.target.value as PosterElement['shape'] })}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="circle">Circle</option>
                <option value="rect">Square</option>
                <option value="pill">Banner Pill</option>
              </select>
            )}

            {selected.kind === 'icon' && (
              <select
                value={selected.iconName}
                onChange={(e) => updateSelected({ iconName: e.target.value as PosterElement['iconName'] })}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="cpu">Tech / CPU</option>
                <option value="book">Book / Learning</option>
                <option value="globe">Globe / Internet</option>
                <option value="trophy">Trophy / Award</option>
                <option value="sparkles">Sparkles / AI</option>
              </select>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Size ({selected.size}px)
                </label>
                <input
                  type="range"
                  min={12}
                  max={120}
                  value={selected.size}
                  onChange={(e) => updateSelected({ size: Number(e.target.value) })}
                  className="w-full accent-electric-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Colour
                </label>
                <input
                  type="color"
                  value={selected.color}
                  onChange={(e) => updateSelected({ color: e.target.value })}
                  className="mt-1 h-7 w-full cursor-pointer rounded border border-slate-300"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={downloadPng}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            <Download className="h-4 w-4" /> Download PNG
          </button>
          <button
            type="button"
            onClick={() => applyTemplate(templateId)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>
      </div>

      {/* Live Poster Canvas Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Live Poster Preview — click & drag any element to reposition</span>
          <span>900 × 640 PNG export</span>
        </div>

        <div
          ref={stageRef}
          onPointerMove={handleStagePointerMove}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerLeave={() => {
            dragRef.current = null;
          }}
          className="relative aspect-[900/640] w-full overflow-hidden rounded-xl border border-slate-300 shadow-inner select-none touch-none dark:border-slate-700"
          style={{ backgroundColor: bgColor }}
        >
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/15" />

          {elements.map((el) => {
            const isSel = el.id === selectedId;
            return (
              <div
                key={el.id}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setSelectedId(el.id);
                  dragRef.current = { id: el.id };
                }}
                style={{
                  left: `${el.x}%`,
                  top: `${el.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className={`absolute cursor-move rounded px-1.5 py-0.5 transition-shadow ${
                  isSel ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-transparent' : ''
                }`}
              >
                {el.kind === 'text' && (
                  <span
                    style={{
                      fontSize: `${el.size}px`,
                      color: el.color,
                      fontWeight: el.bold ? 700 : 400,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {el.text}
                  </span>
                )}
                {el.kind === 'shape' && (
                  <div
                    style={{
                      width: el.shape === 'pill' ? el.size * 2.2 : el.size,
                      height: el.shape === 'pill' ? 42 : el.size,
                      backgroundColor: el.color,
                      borderRadius: el.shape === 'circle' ? '9999px' : el.shape === 'pill' ? '9999px' : '10px',
                    }}
                  />
                )}
                {el.kind === 'icon' && renderIcon(el.iconName, el.size, el.color)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
