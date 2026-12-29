import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from './ThemeContext';

function TestConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}

describe('ThemeContext', () => {
  it('throws outside provider', () => {
    expect(() => render(<TestConsumer />)).toThrow();
  });

  it('toggles theme', async () => {
    localStorage.clear();
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
  });
});
