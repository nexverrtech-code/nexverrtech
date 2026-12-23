import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { pages } from './pages';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {pages.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}

        {/* Short paths kept working for anyone already inside the app. The
            server-side equivalents are in public/_redirects and vercel.json. */}
        <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/industries" element={<Navigate to="/solutions" replace />} />
      </Route>
    </Routes>
  );
}
