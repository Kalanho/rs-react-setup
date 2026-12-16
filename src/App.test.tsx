import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import * as api from './api/weatherApi';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('searches, adds and removes a location', async () => {
    vi.spyOn(api, 'geocodeCity').mockResolvedValue({
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.5,
    });
    vi.spyOn(api, 'fetchWeather').mockResolvedValue({
      tempC: 5,
      code: 0,
      fetchedAt: 1,
    });

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText(/enter city/iu), 'Minsk');
    await userEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText('Minsk')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /add to saved/iu }));

    const removeBtn = await screen.findByRole('button', { name: /remove/iu });
    await userEvent.click(removeBtn);

    await waitFor(() => {
      expect(screen.queryByText('Minsk')).not.toBeInTheDocument();
    });
  });

  it('shows human-readable error on search failure', async () => {
    vi.spyOn(api, 'geocodeCity').mockRejectedValue(new Error('City "X" not found.'));

    render(<App />);
    await userEvent.type(screen.getByPlaceholderText(/enter city/iu), 'X');
    await userEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText(/not found/iu)).toBeInTheDocument();
  });
});
