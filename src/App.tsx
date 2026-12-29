import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { Header } from './components/Header';
import { CartFlyout } from './components/CartFlyout';
import { CatalogPage } from './pages/CatalogPage';
import { Snowfall } from './components/Snowfall';
import './index.css';

const basename = import.meta.env.PROD ? '/rs-react-setup' : '';

export function App() {
  return (
    <BrowserRouter basename={basename}>
      <Snowfall />
      <Header />
      <nav>
        <Link to="/">Catalog</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
        </Routes>
      </main>
      <CartFlyout />
    </BrowserRouter>
  );
}
