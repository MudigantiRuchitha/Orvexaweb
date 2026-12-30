import { useState } from 'react';
import PptxGenJS from 'pptxgenjs';
import { jsPDF } from 'jspdf';
import {
  ArrowDown,
  ArrowUp,
  CheckSquare,
  Download,
  Maximize2,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { SimulationBanner } from '../../components/SimulationBanner';

interface SlideItem {
  id: string;
  heading: string;
  bullets: string[];
  factVerified: boolean;
}

interface TopicDeck {
  id: string;
  label: string;
  slides: Omit<SlideItem, 'id' | 'factVerified'>[];
}

const TOPIC_DECKS: TopicDeck[] = [
  {
    id: 'solar-system',
    label: 'The Solar System (Class 8 Science)',
    slides: [
      {
        heading: 'Our Solar System: An Overview',
        bullets: [
          'Located in the Milky Way galaxy, centered around the Sun.',
          'Includes 8 planets, dwarf planets, moons, and asteroids.',
        ],
      },
      {
        heading: 'Inner Rocky Planets',
        bullets: [
          'Mercury, Venus, Earth, and Mars are terrestrial planets.',
          'Composed mainly of silicate rocks and metals.',
        ],
      },
      {
        heading: 'Outer Gas & Ice Giants',
        bullets: [
          'Jupiter and Saturn are gas giants; Uranus and Neptune are ice giants.',
          'All four outer planets have ring systems.',
        ],
      },
      {
        heading: 'Why Earth Supports Life',
        bullets: [
          'Liquid water, protective atmosphere, and optimal distance from the Sun.',
        ],
      },
    ],
  },
  {
    id: 'renewable-energy',
    label: 'Renewable Energy Sources',
    slides: [
      {
        heading: 'What Is Renewable Energy?',
        bullets: [
          'Energy from natural sources that replenish faster than they are consumed.',
          'Examples: Solar, Wind, Hydro, and Geothermal.',
        ],
      },
      {
        heading: 'Solar & Wind Power',
        bullets: [
          'Solar panels convert sunlight directly into electricity.',
          'Wind turbines harness moving air to spin electric generators.',
        ],
      },
      {
        heading: 'Benefits for Communities',
        bullets: [
          'Reduces greenhouse gas emissions and air pollution.',
          'Supports sustainable energy access for schools and towns.',
        ],
      },
    ],
  },
  {
    id: 'responsible-ai',
    label: 'Responsible AI in Schools',
    slides: [
      {
        heading: 'How AI Assists Learning',
        bullets: [
          'Helps brainstorm study outlines, summarize notes, and practice quizzes.',
          'Works best when students ask clear, specific questions.',
        ],
      },
      {
        heading: 'Fact-Checking & Citations',
        bullets: [
          'AI can occasionally produce confident-sounding mistakes.',
          'Always verify dates, formulas, and facts with school textbooks.',
        ],
      },
      {
        heading: 'Student Privacy Rules',
        bullets: [
          'Never enter personal phone numbers, addresses, or private student records.',
        ],
      },
    ],
  },
];

const THEMES = [
  { id: 'navy', name: 'Navy Tech', bg: '#0b1b3a', text: '#ffffff', accent: '#3b82f6' },
  { id: 'electric', name: 'Electric Blue', bg: '#1e3a8a', text: '#ffffff', accent: '#38bdf8' },
  { id: 'violet', name: 'Violet Academy', bg: '#2e1065', text: '#ffffff', accent: '#a78bfa' },
  { id: 'light', name: 'Clean Classroom', bg: '#f8fafc', text: '#0f172a', accent: '#2563eb' },
];

export default function AiPresentationBuilder() {
  const [topicId, setTopicId] = useState(TOPIC_DECKS[0].id);
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [slides, setSlides] = useState<SlideItem[]>(() =>
    TOPIC_DECKS[0].slides.map((s, idx) => ({
      ...s,
      id: `s-${idx}`,
      factVerified: false,
    }))
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [fullscreenPreview, setFullscreenPreview] = useState(false);

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const activeSlide = slides[activeIdx] ?? slides[0];

  const generateFromTopic = (id: string) => {
    const deck = TOPIC_DECKS.find((d) => d.id === id) ?? TOPIC_DECKS[0];
    setTopicId(deck.id);
    setSlides(
      deck.slides.map((s, idx) => ({
        ...s,
        id: `s-${Date.now()}-${idx}`,
        factVerified: false,
      }))
    );
    setActiveIdx(0);
  };

  const updateActive = (patch: Partial<SlideItem>) => {
    setSlides((prev) =>
      prev.map((s, i) => (i === activeIdx ? { ...s, ...patch } : s))
    );
  };

  const addSlide = () => {
    const next: SlideItem = {
      id: `s-${Date.now()}`,
      heading: 'New Slide Heading',
      bullets: ['Add your verified point here.'],
      factVerified: false,
    };
    setSlides((prev) => [...prev, next]);
    setActiveIdx(slides.length);
  };

  const removeSlide = (idx: number) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== idx));
    setActiveIdx(Math.max(0, idx - 1));
  };

  const moveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSlides(copy);
    setActiveIdx(target);
  };

  const exportPptx = async () => {
    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_16x9';
    slides.forEach((s) => {
      const slide = pptx.addSlide();
      slide.background = { color: theme.bg.replace('#', '') };
      slide.addText(s.heading, {
        x: 0.6,
        y: 0.6,
        w: 8.8,
        h: 0.9,
        fontSize: 26,
        bold: true,
        color: theme.text.replace('#', ''),
      });
      slide.addText(
        s.bullets.map((b) => ({ text: `• ${b}`, options: { breakLine: true } })),
        {
          x: 0.6,
          y: 1.7,
          w: 8.8,
          h: 3.4,
          fontSize: 16,
          color: theme.text.replace('#', ''),
        }
      );
    });
    await pptx.writeFile({ fileName: `orvexa-presentation-${topicId}.pptx` });
  };

  const exportPdf = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    slides.forEach((s, i) => {
      if (i > 0) doc.addPage();
      doc.setFillColor(theme.bg);
      doc.rect(0, 0, 297, 210, 'F');
      doc.setTextColor(theme.text);
      doc.setFontSize(22);
      doc.text(s.heading, 20, 35);
      doc.setFontSize(14);
      let y = 60;
      s.bullets.forEach((b) => {
        const lines = doc.splitTextToSize(`• ${b}`, 250);
        doc.text(lines, 20, y);
        y += lines.length * 8 + 4;
      });
    });
    doc.save(`orvexa-presentation-${topicId}.pdf`);
  };

  const verifiedCount = slides.filter((s) => s.factVerified).length;

  return (
    <div className="space-y-6">
      <SimulationBanner
        label="Curated Offline Outline"
        message="This builder generates curated educational slide outlines offline. Students must review and check off the Fact-Verification Checklist before exporting."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Topic, Slides List & Export */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              1. School Topic Outline
            </label>
            <div className="mt-1.5 flex gap-2">
              <select
                value={topicId}
                onChange={(e) => generateFromTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                {TOPIC_DECKS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => generateFromTopic(topicId)}
                title="Regenerate Outline"
                className="rounded-xl bg-violet-600 px-3 text-white hover:bg-violet-500"
              >
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              2. Presentation Theme
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    themeId === t.id
                      ? 'border-electric-500 ring-2 ring-electric-500/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span
                    className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: t.bg }}
                  />
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                3. Slides ({slides.length})
              </span>
              <button
                type="button"
                onClick={addSlide}
                className="inline-flex items-center gap-1 text-xs font-semibold text-electric-600 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Slide
              </button>
            </div>
            <div className="mt-2 space-y-1.5">
              {slides.map((s, idx) => (
                <div
                  key={s.id}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                    idx === activeIdx
                      ? 'border-electric-500 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="flex-1 truncate text-left font-semibold"
                  >
                    {idx + 1}. {s.heading}
                  </button>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => moveSlide(idx, -1)} aria-label="Move up" className="p-1 hover:text-electric-600">
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => moveSlide(idx, 1)} aria-label="Move down" className="p-1 hover:text-electric-600">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => removeSlide(idx)} aria-label="Delete slide" className="p-1 hover:text-rose-600">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs dark:border-emerald-900 dark:bg-emerald-950/40">
            <p className="font-bold text-emerald-900 dark:text-emerald-200">
              Fact-Verification Progress: {verifiedCount} / {slides.length} slides checked
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={exportPptx}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-electric-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-electric-500"
            >
              <Download className="h-3.5 w-3.5" /> Export PPTX
            </button>
            <button
              type="button"
              onClick={exportPdf}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Download className="h-3.5 w-3.5" /> Export PDF
            </button>
          </div>
        </div>

        {/* Right: Slide Editor & Preview */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Slide {activeIdx + 1} Preview
              </span>
              <button
                type="button"
                onClick={() => setFullscreenPreview(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Fullscreen Slideshow
              </button>
            </div>

            <div
              className="aspect-[16/9] w-full rounded-xl p-8 shadow-md flex flex-col justify-center"
              style={{ backgroundColor: theme.bg, color: theme.text }}
            >
              <div className="mb-3 h-1.5 w-16 rounded-full" style={{ backgroundColor: theme.accent }} />
              <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                {activeSlide.heading}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm sm:text-base opacity-90">
                {activeSlide.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span style={{ color: theme.accent }}>•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Edit Slide Heading
              </label>
              <input
                type="text"
                value={activeSlide.heading}
                onChange={(e) => updateActive({ heading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Edit Bullet Points (one per line)
              </label>
              <textarea
                rows={4}
                value={activeSlide.bullets.join('\n')}
                onChange={(e) =>
                  updateActive({
                    bullets: e.target.value.split('\n'),
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium dark:border-slate-800 dark:bg-slate-950">
              <input
                type="checkbox"
                checked={activeSlide.factVerified}
                onChange={(e) => updateActive({ factVerified: e.target.checked })}
                className="h-4 w-4 accent-emerald-600"
              />
              <CheckSquare className="h-4 w-4 text-emerald-600" />
              <span>Fact-Verification Checklist: I have verified this slide&apos;s facts against a reliable textbook or source.</span>
            </label>
          </div>
        </div>
      </div>

      {/* Fullscreen Slideshow Modal */}
      {fullscreenPreview && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between p-8"
          style={{ backgroundColor: theme.bg, color: theme.text }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest opacity-70">
              Slide {activeIdx + 1} of {slides.length}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenPreview(false)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>

          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
              {activeSlide.heading}
            </h2>
            <ul className="mt-8 space-y-4 text-xl sm:text-2xl opacity-90">
              {activeSlide.bullets.map((b, i) => (
                <li key={i}>• {b}</li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center gap-4">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-white/30 px-5 py-2 text-sm font-semibold disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIdx === slides.length - 1}
              onClick={() => setActiveIdx((i) => Math.min(slides.length - 1, i + 1))}
              className="rounded-xl bg-electric-500 px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
