import { Route, Routes } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { ListPage } from '../pages/list/ListPage';
import { AboutPage } from '../pages/about/AboutPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ListPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
