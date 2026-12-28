import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';

function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  );
}

describe('App', () => {
  it('renders navigation links', () => {
    renderApp();
    expect(screen.getByRole('link', { name: /catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  });

  it('renders the cart flyout', () => {
    renderApp();
    expect(screen.getByTestId('cart-flyout')).toBeInTheDocument();
  });
});
