import { NavLink, Outlet } from 'react-router-dom';
import './Layout.css';

export function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <nav className="layout__nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Characters
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="layout__main">
        <Outlet />
      </main>

      <footer className="layout__footer">
        <span>RS School React · Task 2 — Routing</span>
      </footer>
    </div>
  );
}
