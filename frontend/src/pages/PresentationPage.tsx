import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Play,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CLASS_CURRICULA, PROGRAMME_OVERVIEW } from '../data/syllabus';
import { PROJECTS } from '../data/projects';

interface Slide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  demos?: { label: string; to: string }[];
}

const SLIDES: Slide[] = [
  {
    id: 'intro',
    badge: 'Slide 1 / 7 • Programme Introduction',
    title: 'Orvexa Technologies – Future Skills Education Programme',
    subtitle: PROGRAMME_OVERVIEW.tagline,
    bullets: [
      `Target Grades: Classes 7, 8 & 9 (distinct year-by-year progression)`,
      `Duration: ${PROGRAMME_OVERVIEW.duration} (${PROGRAMME_OVERVIEW.trainingHours})`,
      `Methodology: ${PROGRAMME_OVERVIEW.teachingMethod}`,
      `Bilingual Delivery: ${PROGRAMME_OVERVIEW.languages}`,
      '13 live interactive project demonstrations running directly in-browser',
    ],
    demos: [{ label: 'Browse All 13 Live Demos', to: '/projects' }],
  },
  {
    id: 'class-7',
    badge: 'Slide 2 / 7 • Class 7 Curriculum & Live Demos',
    title: CLASS_CURRICULA[7].title,
    subtitle: CLASS_CURRICULA[7].learningObjective,
    bullets: [
      'Weeks 1–6: Computer fundamentals, OS, files, internet & safe behaviour',
      'Weeks 7–12: Everyday AI, guided AI assistants & simple prompts',
      'Weeks 13–18: Digital posters, digital safety & logical thinking',
      'Weeks 19–24: Scratch block coding, mini-projects & final presentation',
    ],
    demos: PROJECTS.filter((p) => p.classLevel === 7).map((p) => ({
      label: p.title,
      to: `/projects/${p.slug}`,
    })),
  },
  {
    id: 'class-8',
    badge: 'Slide 3 / 7 • Class 8 Curriculum & Live Demos',
    title: CLASS_CURRICULA[8].title,
    subtitle: CLASS_CURRICULA[8].learningObjective,
    bullets: [
      'Weeks 1–8: Organized file management, AI fundamentals & responsible use',
      'Weeks 9–14: Prompt engineering, summarization & creative AI presentations',
      'Weeks 15–18: Fact-checking, bias, digital ethics, algorithms & flowcharts',
      'Weeks 19–24: Introductory Python (variables, I/O, calculator/quiz) & final project',
    ],
    demos: PROJECTS.filter((p) => p.classLevel === 8).map((p) => ({
      label: p.title,
      to: `/projects/${p.slug}`,
    })),
  },
  {
    id: 'class-9',
    badge: 'Slide 4 / 7 • Class 9 Curriculum & Live Demos',
    title: CLASS_CURRICULA[9].title,
    subtitle: CLASS_CURRICULA[9].learningObjective,
    bullets: [
      'Weeks 1–12: Cybersecurity, cloud concepts, LLMs, prompt problem-solving & source checking',
      'Weeks 13–18: Python operators, conditions, loops, functions & lists',
      'Weeks 19–20: Simple datasets, tables, charts & data visualization',
      'Weeks 21–24: Introductory ML image classification & educational AI assistant capstone',
    ],
    demos: PROJECTS.filter((p) => p.classLevel === 9).map((p) => ({
      label: p.title,
      to: `/projects/${p.slug}`,
    })),
  },
  {
    id: 'outcomes',
    badge: 'Slide 5 / 7 • Expected Learning Outcomes',
    title: 'Progressive Outcomes Across Classes 7, 8 & 9',
    subtitle: 'Students build measurable digital, coding, and responsible-AI skills every year.',
    bullets: [
      `Class 7: ${CLASS_CURRICULA[7].expectedOutcome}`,
      `Class 8: ${CLASS_CURRICULA[8].expectedOutcome}`,
      `Class 9: ${CLASS_CURRICULA[9].expectedOutcome}`,
    ],
  },
  {
    id: 'assessment',
    badge: 'Slide 6 / 7 • Assessment Methodology',
    title: '100-Mark Continuous & Project-Based Assessment',
    subtitle: 'Balanced evaluation emphasizing hands-on understanding rather than rote memorization.',
    bullets: [
      'Practical assignments: 25 marks | Final project: 25 marks',
      'Monthly assessments: 20 marks | Coding & AI activities: 20 marks',
      'Participation & classroom engagement: 10 marks',
      'Recognition: 90–100 Excellence | 75–89 Outstanding | 60–74 Successful Completion',
    ],
    demos: [{ label: 'Open Assessment Calculator', to: '/assessment' }],
  },
  {
    id: 'partnership',
    badge: 'Slide 7 / 7 • School Partnership',
    title: 'School Partnership & Student Safety Commitment',
    subtitle: 'Ready for classroom and computer laboratory delivery with strict child-safety policies.',
    bullets: [
      'Weekly structure: 1 hr theory + 1 hr mentor demo + 1 hr student practice',
      'No personal student data shared with external AI tools',
      'Bilingual English & Telugu mentor support',
      'Enrichment programme (not affiliated with CBSE, ICSE, or government boards)',
    ],
    demos: [{ label: 'View School Partnership Page', to: '/partnership' }],
  },
];

export default function PresentationPage() {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const navigate = useNavigate();

  const nextSlide = useCallback(() => {
    setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, navigate]);

  const slide = SLIDES[index];

  return (
    <div className="flex min-h-screen flex-col bg-navy-950 text-white">
      <SeoHead title="Presentation Mode" />

      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-electric-600 px-3 py-1 text-xs font-bold tracking-wider uppercase">
            ORVEXA
          </span>
          <span className="text-sm font-medium text-slate-300">
            School Management Presentation Mode
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-navy-800"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-navy-800"
          >
            <X className="h-4 w-4" />
            <span>Exit Presentation</span>
          </Link>
        </div>
      </header>

      {/* Slide Content */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-12">
        <span className="inline-block w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold text-blue-300">
          {slide.badge}
        </span>

        <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
          {slide.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">{slide.subtitle}</p>

        <ul className="mt-8 space-y-3.5">
          {slide.bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-3 rounded-xl border border-slate-800 bg-navy-900/70 px-5 py-3.5 text-base text-slate-100"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-electric-400" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {slide.demos && slide.demos.length > 0 && (
          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Launch Live Demonstration
            </p>
            <div className="flex flex-wrap gap-3">
              {slide.demos.map((d) => (
                <Link
                  key={d.to}
                  to={d.to}
                  className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500"
                >
                  <Play className="h-4 w-4" />
                  <span>{d.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Controls Footer */}
      <footer className="flex items-center justify-between border-t border-slate-800 px-6 py-4">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-electric-500' : 'w-2.5 bg-slate-700 hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-400 sm:inline">
            Use ← / → arrow keys to navigate
          </span>
          <button
            type="button"
            onClick={prevSlide}
            disabled={index === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-navy-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <button
            type="button"
            onClick={nextSlide}
            disabled={index === SLIDES.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl bg-electric-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
