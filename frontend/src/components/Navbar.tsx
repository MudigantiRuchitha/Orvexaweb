import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Cpu,
  Globe,
  Menu,
  Moon,
  Presentation,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { language, toggleLanguage, theme, toggleTheme, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('navHome') },
    { to: '/about', label: t('navAbout') },
    { to: '/curriculum/class-7', label: t('navCurriculum') },
    { to: '/projects', label: t('navProjects') },
    { to: '/ai-lab', label: t('navAiLab') },
    { to: '/coding-lab', label: t('navCodingLab') },
    { to: '/assessment', label: t('navAssessment') },
    { to: '/partnership', label: t('navPartnership') },
    { to: '/contact', label: t('navContact') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 via-electric-600 to-violet-600 text-white shadow-sm">
            <Cpu className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-extrabold tracking-wide text-navy-900 dark:text-white">
              ORVEXA
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-electric-600 dark:text-blue-400">
              Technologies
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-electric-600 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/presentation"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-800 dark:bg-electric-600 dark:hover:bg-electric-500"
            title={t('launchPresentation')}
          >
            <Presentation className="h-3.5 w-3.5" />
            <span>{t('navPresentation')}</span>
          </Link>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Toggle language between English and Telugu"
          >
            <Globe className="h-3.5 w-3.5 text-electric-600 dark:text-blue-400" />
            <span>{language === 'en' ? 'EN / తెలుగు' : 'తెలుగు / EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={theme === 'light' ? t('darkMode') : t('lightMode')}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-blue-50 text-electric-600 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/presentation"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white dark:bg-electric-600"
            >
              <Presentation className="h-4 w-4" />
              <span>{t('launchPresentation')}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
