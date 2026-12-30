import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, RotateCcw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { t, resetDemoData } = useApp();
  const [clearedMsg, setClearedMsg] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setClearedMsg(true);
    setTimeout(() => setClearedMsg(false), 3000);
  };

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 to-violet-500 text-white">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  ORVEXA TECHNOLOGIES
                </p>
                <p className="text-xs text-blue-300">{t('programmeTitle')}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t('tagline')}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t('resetLocalData')}</span>
              </button>
              {clearedMsg && (
                <span className="text-xs text-emerald-400">{t('localDataCleared')}</span>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Programme
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-white">
                  About the Programme
                </Link>
              </li>
              <li>
                <Link to="/curriculum/class-7" className="hover:text-white">
                  Class 7 – Digital Discovery
                </Link>
              </li>
              <li>
                <Link to="/curriculum/class-8" className="hover:text-white">
                  Class 8 – AI Exploration
                </Link>
              </li>
              <li>
                <Link to="/curriculum/class-9" className="hover:text-white">
                  Class 9 – Applied AI & Python
                </Link>
              </li>
              <li>
                <Link to="/assessment" className="hover:text-white">
                  Assessment Framework
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Labs & Schools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/projects" className="hover:text-white">
                  Interactive Project Gallery (13)
                </Link>
              </li>
              <li>
                <Link to="/ai-lab" className="hover:text-white">
                  AI Learning Lab
                </Link>
              </li>
              <li>
                <Link to="/coding-lab" className="hover:text-white">
                  Coding Lab
                </Link>
              </li>
              <li>
                <Link to="/partnership" className="hover:text-white">
                  School Partnership
                </Link>
              </li>
              <li>
                <Link to="/presentation" className="hover:text-white">
                  Presentation Mode
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white">
                  Privacy & Student Safety
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
            <p>{t('footerDisclaimer')}</p>
          </div>
          <p className="shrink-0">© {new Date().getFullYear()} Orvexa Technologies.</p>
        </div>
      </div>
    </footer>
  );
}
