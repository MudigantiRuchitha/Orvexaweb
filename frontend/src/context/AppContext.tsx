import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language, ThemeMode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { storageService } from '../services/storage';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
  resetDemoData: () => void;
  visitedCount: number;
  markVisited: (projectId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => storageService.getLanguage());
  const [theme, setThemeState] = useState<ThemeMode>(() => storageService.getTheme());
  const [visitedCount, setVisitedCount] = useState<number>(
    () => storageService.getProgress().visitedProjects.length
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    storageService.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'te' ? 'te' : 'en';
    storageService.setLanguage(language);
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'te' : 'en'));
  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  const t = (key: string) => TRANSLATIONS[language][key] ?? TRANSLATIONS.en[key] ?? key;

  const markVisited = (projectId: string) => {
    storageService.markProjectVisited(projectId);
    setVisitedCount(storageService.getProgress().visitedProjects.length);
  };

  const resetDemoData = () => {
    storageService.clearAllDemoData();
    setVisitedCount(0);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        t,
        resetDemoData,
        visitedCount,
        markVisited,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
