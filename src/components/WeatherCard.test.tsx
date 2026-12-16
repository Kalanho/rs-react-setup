import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WeatherCard } from './WeatherCard';

describe('WeatherCard', () => {
  it('renders name, temp, and calls onAdd', async () => {
    const onAdd = vi.fn();
    render(<WeatherCard name="Minsk" temp={5} code={0} units="metric" onAdd={onAdd} />);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText(/5°C/iu)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to saved/iu }));
    expect(onAdd).toHaveBeenCalledOnce();
  });
});
