import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { CartFlyout } from './components/CartFlyout';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Catalog</Link> | <Link to="/about">About</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <CartFlyout />
    </BrowserRouter>
  );
}
