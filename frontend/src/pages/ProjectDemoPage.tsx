import React, { Suspense, lazy, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { useApp } from '../context/AppContext';
import { PROJECTS } from '../data/projects';

const DigitalPosterMaker = lazy(() => import('../demos/class7/DigitalPosterMaker'));
const AiAwarenessPoster = lazy(() => import('../demos/class7/AiAwarenessPoster'));
const BlockCodingPlayground = lazy(() => import('../demos/class7/BlockCodingPlayground'));
const InteractiveQuizGame = lazy(() => import('../demos/class7/InteractiveQuizGame'));

const AiPresentationBuilder = lazy(() => import('../demos/class8/AiPresentationBuilder'));
const DigitalAwarenessCampaign = lazy(() => import('../demos/class8/DigitalAwarenessCampaign'));
const PromptEngineeringLab = lazy(() => import('../demos/class8/PromptEngineeringLab'));
const PythonPlayground = lazy(() => import('../demos/class8/PythonPlayground'));

const StudentMarksCalculator = lazy(() => import('../demos/class9/StudentMarksCalculator'));
const AutomatedQuizApp = lazy(() => import('../demos/class9/AutomatedQuizApp'));
const DataVisualizationDashboard = lazy(() => import('../demos/class9/DataVisualizationDashboard'));
const MlImageClassifier = lazy(() => import('../demos/class9/MlImageClassifier'));
const EducationalAiAssistant = lazy(() => import('../demos/class9/EducationalAiAssistant'));

const DEMO_MAP: Record<string, React.ComponentType> = {
  'digital-poster-maker': DigitalPosterMaker,
  'ai-awareness-poster': AiAwarenessPoster,
  'block-coding-playground': BlockCodingPlayground,
  'interactive-quiz-game': InteractiveQuizGame,
  'ai-presentation-builder': AiPresentationBuilder,
  'digital-awareness-campaign': DigitalAwarenessCampaign,
  'prompt-engineering-lab': PromptEngineeringLab,
  'python-playground': PythonPlayground,
  'student-marks-calculator': StudentMarksCalculator,
  'automated-quiz-app': AutomatedQuizApp,
  'data-visualization-dashboard': DataVisualizationDashboard,
  'ml-image-classifier': MlImageClassifier,
  'educational-ai-assistant': EducationalAiAssistant,
};

export default function ProjectDemoPage() {
  const { slug } = useParams<{ slug: string }>();
  const { markVisited, t } = useApp();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      markVisited(project.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  if (!project || !slug || !DEMO_MAP[slug]) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold">Project Demo Not Found</h1>
        <Link to="/projects" className="mt-4 inline-block text-electric-600 hover:underline">
          {t('backToGallery')}
        </Link>
      </div>
    );
  }

  const DemoComponent = DEMO_MAP[slug];

  return (
    <>
      <SeoHead title={project.title} description={project.shortDescription} />
      <PageHeader
        badge={`Project #${project.number} • Class ${project.classLevel} • ${project.difficulty}`}
        title={project.title}
        subtitle={project.shortDescription}
        actions={
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t('backToGallery')}</span>
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <Loader2 className="h-5 w-5 animate-spin text-electric-600" />
                <span>Loading interactive workspace...</span>
              </div>
            </div>
          }
        >
          <DemoComponent />
        </Suspense>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
            Learning Objectives
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {project.learningObjectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
