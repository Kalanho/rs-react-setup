import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from './Header';
import { ThemeProvider } from '../context/ThemeContext';

describe('Header', () => {
  it('renders toggle theme button', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: /toggle theme/iu })).toBeInTheDocument();
  });

  it('toggles theme on click', async () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );
    const button = screen.getByRole('button', { name: /toggle theme/iu });
    await userEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
