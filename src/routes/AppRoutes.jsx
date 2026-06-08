import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import Spinner from '../components/Spinner';

// Lazy load portfolio landing page and project subpages
const MainPortfolio = lazy(() => import('../pages/MainPortfolio'));
const ProjectBanking = lazy(() => import('../pages/ProjectBanking'));
const ProjectWeather = lazy(() => import('../pages/ProjectWeather'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          {/* Section routes that point to the unified scroll landing container */}
          <Route index element={<MainPortfolio />} />
          <Route path="about" element={<MainPortfolio />} />
          <Route path="skills" element={<MainPortfolio />} />
          <Route path="projects" element={<MainPortfolio />} />
          <Route path="education" element={<MainPortfolio />} />
          <Route path="certifications" element={<MainPortfolio />} />
          <Route path="contact" element={<MainPortfolio />} />

          {/* Dedicated project subpages */}
          <Route path="projects/banking-system" element={<ProjectBanking />} />
          <Route path="projects/weather-app" element={<ProjectWeather />} />

          {/* Catch-all route */}
          <Route path="*" element={<MainPortfolio />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
