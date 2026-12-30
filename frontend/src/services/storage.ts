import type { DemoProgress, Language, ThemeMode } from '../types';

const KEYS = {
  LANGUAGE: 'orvexa_lang',
  THEME: 'orvexa_theme',
  PROGRESS: 'orvexa_demo_progress',
  CUSTOM_QUIZ_C7: 'orvexa_custom_quiz_c7',
  AUTO_QUIZ_HISTORY: 'orvexa_auto_quiz_history',
  AUTO_QUIZ_CUSTOM: 'orvexa_auto_quiz_custom',
  DATA_DASHBOARD_ROWS: 'orvexa_data_dashboard_rows',
} as const;

export const storageService = {
  getLanguage(): Language {
    try {
      const val = localStorage.getItem(KEYS.LANGUAGE);
      return val === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  },
  setLanguage(lang: Language): void {
    try {
      localStorage.setItem(KEYS.LANGUAGE, lang);
    } catch {
      // ignore storage quota/security errors
    }
  },
  getTheme(): ThemeMode {
    try {
      const val = localStorage.getItem(KEYS.THEME);
      return val === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  },
  setTheme(theme: ThemeMode): void {
    try {
      localStorage.setItem(KEYS.THEME, theme);
    } catch {
      // ignore
    }
  },
  getProgress(): DemoProgress {
    try {
      const raw = localStorage.getItem(KEYS.PROGRESS);
      if (!raw) return { visitedProjects: [], completedQuizzes: {} };
      return JSON.parse(raw) as DemoProgress;
    } catch {
      return { visitedProjects: [], completedQuizzes: {} };
    }
  },
  saveProgress(progress: DemoProgress): void {
    try {
      localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore
    }
  },
  markProjectVisited(projectId: string): void {
    const progress = this.getProgress();
    if (!progress.visitedProjects.includes(projectId)) {
      progress.visitedProjects.push(projectId);
      this.saveProgress(progress);
    }
  },
  getItem<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  },
  clearAllDemoData(): void {
    try {
      Object.values(KEYS).forEach((k) => {
        if (k !== KEYS.LANGUAGE && k !== KEYS.THEME) {
          localStorage.removeItem(k);
        }
      });
    } catch {
      // ignore
    }
  },
};

export { KEYS as STORAGE_KEYS };
