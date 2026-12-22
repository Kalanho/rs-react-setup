import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <nav aria-label="navigation" className="app-nav">
          <NavLink to="/" end>
            Characters
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <span>RS School React · Task 2 — Routing</span>
      </footer>
    </div>
  );
}
