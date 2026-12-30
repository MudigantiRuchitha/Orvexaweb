import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const ProjectsGalleryPage = lazy(() => import('./pages/ProjectsGalleryPage'));
const ProjectDemoPage = lazy(() => import('./pages/ProjectDemoPage'));
const AiLabPage = lazy(() => import('./pages/AiLabPage'));
const CodingLabPage = lazy(() => import('./pages/CodingLabPage'));
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'));
const PartnershipPage = lazy(() => import('./pages/PartnershipPage'));
const PresentationPage = lazy(() => import('./pages/PresentationPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Loader2 className="h-7 w-7 animate-spin text-electric-600" />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/presentation" element={<PresentationPage />} />
            <Route
              path="*"
              element={
                <Layout>
                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/curriculum" element={<CurriculumPage />} />
                      <Route path="/curriculum/:classSlug" element={<CurriculumPage />} />
                      <Route path="/projects" element={<ProjectsGalleryPage />} />
                      <Route path="/projects/:slug" element={<ProjectDemoPage />} />
                      <Route path="/ai-lab" element={<AiLabPage />} />
                      <Route path="/coding-lab" element={<CodingLabPage />} />
                      <Route path="/assessment" element={<AssessmentPage />} />
                      <Route path="/partnership" element={<PartnershipPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/privacy" element={<PrivacyPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </Layout>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  );
}
