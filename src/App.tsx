import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ScrollToTop from './components/shared/ScrollToTop';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));

function GlobeFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center font-mono text-xs text-text-secondary">
      正在加载 3D 项目归档…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="projects"
            element={
              <Suspense fallback={<GlobeFallback />}>
                <ProjectsPage />
              </Suspense>
            }
          />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
