import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { Header } from './components/Header';
import { CartFlyout } from './components/CartFlyout';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { Snowfall } from './components/Snowfall';
import './index.css';

const basename = import.meta.env.PROD ? '/rs-react-setup/' : '';

export function App() {
  return (
    <BrowserRouter basename={basename}>
      <Snowfall />
      <Header />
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
