export type Language = 'en' | 'te';
export type ThemeMode = 'light' | 'dark';
export type ClassLevel = 7 | 8 | 9;

export interface SyllabusWeekModule {
  weeks: string;
  title: string;
  topics: string;
  practicalActivity: string;
  tools: string[];
}

export interface ClassCurriculum {
  classLevel: ClassLevel;
  slug: string;
  title: string;
  subtitle: string;
  learningObjective: string;
  expectedOutcome: string;
  suggestedTools: string[];
  practicalProjects: string[];
  modules: SyllabusWeekModule[];
  assessmentNote: string;
}

export interface ProjectMeta {
  id: string;
  number: number;
  slug: string;
  title: string;
  titleTe: string;
  classLevel: ClassLevel;
  difficulty: 'Beginner' | 'Intermediate' | 'Applied';
  category: 'Design' | 'AI Literacy' | 'Block Coding' | 'Python' | 'Data Science' | 'Machine Learning' | 'Quiz';
  shortDescription: string;
  shortDescriptionTe: string;
  technologies: string[];
  learningObjectives: string[];
  isSimulation?: boolean;
  simulationLabel?: string;
}

export interface DemoProgress {
  visitedProjects: string[];
  completedQuizzes: Record<string, { score: number; total: number; date: string }>;
  assessmentSaved?: {
    practical: number;
    monthly: number;
    codingAi: number;
    finalProject: number;
    participation: number;
  };
}
