import { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { SimulationBanner } from '../../components/SimulationBanner';

interface TopicPreset {
  id: string;
  label: string;
  title: string;
  slogan: string;
  message: string;
  points: string[];
  suggestion: string;
  accentColor: string;
}

const TOPICS: TopicPreset[] = [
  {
    id: 'env',
    label: 'Environmental Protection',
    title: 'Protect Our Green Planet',
    slogan: 'Plant Today, Breathe Tomorrow',
    message: 'Every small eco-friendly habit in school and home helps keep our air clean and ecosystems healthy.',
    points: [
      'Reduce single-use plastics in school lunches',
      'Plant and care for native trees on campus',
      'Separate dry and wet waste responsibly',
    ],
    suggestion: 'AI Design Suggestion: Pair deep forest green (#064e3b) with crisp white headings and 3 concise action bullets.',
    accentColor: '#059669',
  },
  {
    id: 'water',
    label: 'Water Conservation',
    title: 'Every Drop Counts',
    slogan: 'Save Water, Secure Our Future',
    message: 'Freshwater is precious. Turning off taps and fixing leaks saves thousands of litres every year.',
    points: [
      'Close taps tightly after washing hands',
      'Report leaking school pipes immediately',
      'Support rainwater harvesting at school',
    ],
    suggestion: 'AI Design Suggestion: Use ocean blue (#1d4ed8) for clarity and highlight the slogan in high-contrast sky blue.',
    accentColor: '#2563eb',
  },
  {
    id: 'cyber',
    label: 'Cyber Safety',
    title: 'Stay Smart & Safe Online',
    slogan: 'Think Before You Click or Share',
    message: 'Protect your privacy online by using strong passwords and never sharing personal information with strangers.',
    points: [
      'Never share passwords, home address, or school ID publicly',
      'Verify surprising news before forwarding',
      'Report cyberbullying to a teacher or parent immediately',
    ],
    suggestion: 'AI Design Suggestion: Use navy blue (#0b1b3a) with violet highlights to convey trust and digital security.',
    accentColor: '#7c3aed',
  },
  {
    id: 'road',
    label: 'Road Safety',
    title: 'Alert Today, Alive Tomorrow',
    slogan: 'Follow Signals, Protect Lives',
    message: 'Safe walking, cycling, and school-bus habits keep every student safe on the way to school.',
    points: [
      'Always use zebra crossings and look both ways',
      'Wear a helmet when riding a bicycle or two-wheeler',
      'Never use headphones while crossing streets',
    ],
    suggestion: 'AI Design Suggestion: Use warm amber accents (#d97706) for road awareness visibility against dark slate.',
    accentColor: '#d97706',
  },
];

export default function AiAwarenessPoster() {
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const currentPreset = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];

  const [title, setTitle] = useState(currentPreset.title);
  const [slogan, setSlogan] = useState(currentPreset.slogan);
  const [message, setMessage] = useState(currentPreset.message);
  const [pointsText, setPointsText] = useState(currentPreset.points.join('\n'));
  const [accentColor, setAccentColor] = useState(currentPreset.accentColor);

  const handleTopicChange = (id: string) => {
    const next = TOPICS.find((t) => t.id === id) ?? TOPICS[0];
    setTopicId(next.id);
    setTitle(next.title);
    setSlogan(next.slogan);
    setMessage(next.message);
    setPointsText(next.points.join('\n'));
    setAccentColor(next.accentColor);
  };

  const pointsList = pointsText
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  const downloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0b1b3a';
    ctx.fillRect(0, 0, 900, 640);

    // Top accent bar
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 0, 900, 18);

    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`ORVEXA STUDENT AWARENESS POSTER • ${currentPreset.label.toUpperCase()}`, 50, 66);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(title, 50, 125);

    ctx.fillStyle = accentColor;
    ctx.fillRect(50, 150, 800, 48);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`"${slogan}"`, 70, 181);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '18px sans-serif';
    const words = message.split(' ');
    let line = '';
    let y = 240;
    words.forEach((w) => {
      const test = line + w + ' ';
      if (ctx.measureText(test).width > 790) {
        ctx.fillText(line, 50, y);
        line = w + ' ';
        y += 28;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 50, y);

    y += 50;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Key Awareness Points:', 50, y);
    y += 32;
    ctx.font = '17px sans-serif';
    ctx.fillStyle = '#cbd5e1';
    pointsList.slice(0, 5).forEach((pt) => {
      ctx.fillText(`• ${pt}`, 60, y);
      y += 32;
    });

    ctx.fillStyle = '#64748b';
    ctx.font = '14px sans-serif';
    ctx.fillText('Created with Orvexa Technologies Class 7 AI Awareness Poster Studio', 50, 600);

    const link = document.createElement('a');
    link.download = `awareness-poster-${topicId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <SimulationBanner
        label="Simulated AI Suggestions"
        message="This activity uses curated offline educational examples to demonstrate how AI assists with slogans, key points, and design ideas without requiring external AI accounts."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Select Awareness Topic
            </label>
            <select
              value={topicId}
              onChange={(e) => handleTopicChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-3 text-xs text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
            <div className="flex items-center gap-1.5 font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Simulated AI Design Suggestion</span>
            </div>
            <p className="mt-1">{currentPreset.suggestion}</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Poster Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Slogan
            </label>
            <input
              type="text"
              value={slogan}
              onChange={(e) => setSlogan(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Awareness Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Educational Points (one per line)
            </label>
            <textarea
              rows={3}
              value={pointsText}
              onChange={(e) => setPointsText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Accent Colour
            </label>
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="h-8 w-12 cursor-pointer rounded border border-slate-300"
            />
          </div>

          <button
            type="button"
            onClick={downloadPng}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
          >
            <Download className="h-4 w-4" />
            Download Awareness Poster (PNG)
          </button>
        </div>

        {/* Live Poster Preview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-hidden rounded-xl bg-navy-950 text-white shadow-lg">
            <div className="h-3 w-full" style={{ backgroundColor: accentColor }} />
            <div className="p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
                Orvexa Student Awareness • {currentPreset.label}
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold">{title}</h3>
              <div
                className="mt-4 rounded-lg px-4 py-2.5 font-display text-base font-bold text-white"
                style={{ backgroundColor: accentColor }}
              >
                “{slogan}”
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-200">{message}</p>
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Action Points
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {pointsList.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
