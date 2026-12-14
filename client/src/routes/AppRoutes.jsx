import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import Spinner from '../components/common/Spinner';

// Lazy load portfolio landing page and project subpages
const MainPortfolio = lazy(() => import('../pages/MainPortfolio'));
const ProjectBanking = lazy(() => import('../pages/ProjectBanking'));
const ProjectWeather = lazy(() => import('../pages/ProjectWeather'));
const AdminPage = lazy(() => import('../pages/AdminPage'));
const ProjectDetail = lazy(() => import('../pages/ProjectDetail'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          {/* Section routes that point to the unified scroll landing container */}
          <Route index element={<MainPortfolio />} />
          <Route path="about" element={<MainPortfolio />} />
          <Route path="skills" element={<MainPortfolio />} />
          <Route path="experience" element={<MainPortfolio />} />
          <Route path="projects" element={<MainPortfolio />} />
          <Route path="education" element={<MainPortfolio />} />
          <Route path="certifications" element={<MainPortfolio />} />
          <Route path="contact" element={<MainPortfolio />} />

          {/* Admin Routes */}
          <Route path="admin" element={<AdminPage />} />
          <Route path="admin/*" element={<AdminPage />} />

          {/* Dedicated project subpages */}
          <Route path="projects/banking-system" element={<ProjectBanking />} />
          <Route path="projects/weather-app" element={<ProjectWeather />} />
          <Route path="projects/:projectId" element={<ProjectDetail />} />

          {/* Catch-all route */}
          <Route path="*" element={<MainPortfolio />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
