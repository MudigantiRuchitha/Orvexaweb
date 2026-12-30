import { useState } from 'react';
import { Download, Globe, Megaphone, ShieldCheck, Smartphone } from 'lucide-react';

const CAMPAIGN_TOPICS = [
  {
    id: 'misinfo',
    label: 'Verify Before You Forward',
    headline: 'PAUSE BEFORE YOU SHARE',
    slogan: 'Fact-Check First. Stop Rumours Fast.',
    message: 'Unverified forwards and AI-edited images can mislead classmates and families. Always check trusted news or school sources.',
  },
  {
    id: 'privacy',
    label: 'Protect Student Privacy',
    headline: 'YOUR DATA IS YOURS',
    slogan: 'Keep Passwords & Personal Info Private.',
    message: 'Never enter your home address, phone number, or school ID into unknown apps or public AI chats.',
  },
  {
    id: 'cyber',
    label: 'Respectful Digital Citizenship',
    headline: 'BE KIND ONLINE',
    slogan: 'Think Twice. Speak With Respect.',
    message: 'Behind every screen is a real person. Stand up against cyberbullying and support a safe school community.',
  },
];

const TEMPLATES = [
  { id: 'bold', name: 'Bold Banner' },
  { id: 'split', name: 'Split Card' },
];

export default function DigitalAwarenessCampaign() {
  const [topicId, setTopicId] = useState(CAMPAIGN_TOPICS[0].id);
  const [template, setTemplate] = useState('bold');
  const [headline, setHeadline] = useState(CAMPAIGN_TOPICS[0].headline);
  const [slogan, setSlogan] = useState(CAMPAIGN_TOPICS[0].slogan);
  const [message, setMessage] = useState(CAMPAIGN_TOPICS[0].message);
  const [primaryColor, setPrimaryColor] = useState('#1d4ed8');
  const [accentColor, setAccentColor] = useState('#7c3aed');
  const [graphic, setGraphic] = useState<'shield' | 'megaphone' | 'globe' | 'phone'>('shield');

  const handleTopic = (id: string) => {
    const t = CAMPAIGN_TOPICS.find((c) => c.id === id) ?? CAMPAIGN_TOPICS[0];
    setTopicId(t.id);
    setHeadline(t.headline);
    setSlogan(t.slogan);
    setMessage(t.message);
  };

  const downloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0b1b3a';
    ctx.fillRect(0, 0, 900, 600);

    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 0, template === 'split' ? 300 : 900, template === 'split' ? 600 : 140);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('ORVEXA DIGITAL AWARENESS CAMPAIGN', 40, 48);

    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(headline, template === 'split' ? 330 : 40, 105);

    ctx.fillStyle = accentColor;
    ctx.fillRect(template === 'split' ? 330 : 40, 175, 520, 46);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(slogan, (template === 'split' ? 330 : 40) + 18, 205);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '19px sans-serif';
    const xStart = template === 'split' ? 330 : 40;
    const maxW = template === 'split' ? 520 : 800;
    let line = '';
    let y = 270;
    message.split(' ').forEach((word) => {
      const test = line + word + ' ';
      if (ctx.measureText(test).width > maxW) {
        ctx.fillText(line, xStart, y);
        line = word + ' ';
        y += 30;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, xStart, y);

    const link = document.createElement('a');
    link.download = `campaign-${topicId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const renderGraphic = () => {
    const cls = 'h-12 w-12 text-white';
    switch (graphic) {
      case 'megaphone':
        return <Megaphone className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'phone':
        return <Smartphone className={cls} />;
      default:
        return <ShieldCheck className={cls} />;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            Campaign Topic
          </label>
          <select
            value={topicId}
            onChange={(e) => handleTopic(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {CAMPAIGN_TOPICS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Template
            </label>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Graphic Icon
            </label>
            <select
              value={graphic}
              onChange={(e) => setGraphic(e.target.value as typeof graphic)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="shield">Safety Shield</option>
              <option value="megaphone">Megaphone</option>
              <option value="globe">Digital Globe</option>
              <option value="phone">Smart Device</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Headline
          </label>
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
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

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Primary Colour
            </label>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="mt-1 h-8 w-full cursor-pointer rounded border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Accent Colour
            </label>
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="mt-1 h-8 w-full cursor-pointer rounded border border-slate-300"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={downloadPng}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
        >
          <Download className="h-4 w-4" /> Download Campaign (PNG)
        </button>
      </div>

      {/* Campaign Preview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`overflow-hidden rounded-xl bg-navy-950 text-white shadow-lg ${
            template === 'split' ? 'grid md:grid-cols-12' : ''
          }`}
        >
          <div
            className={`flex flex-col justify-between p-6 ${
              template === 'split' ? 'md:col-span-4' : ''
            }`}
            style={{ backgroundColor: primaryColor }}
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
              Orvexa Campaign
            </span>
            <div className="my-4">{renderGraphic()}</div>
            <span className="text-xs font-medium text-white/80">Class 8 Digital Ethics</span>
          </div>

          <div className={`p-8 ${template === 'split' ? 'md:col-span-8' : ''}`}>
            <h3 className="font-display text-3xl font-extrabold">{headline}</h3>
            <div
              className="mt-4 inline-block rounded-lg px-4 py-2 text-sm font-bold text-white"
              style={{ backgroundColor: accentColor }}
            >
              {slogan}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-200">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
