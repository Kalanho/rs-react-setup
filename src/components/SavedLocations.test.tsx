import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SavedLocations } from './SavedLocations';
import type { SavedLocation } from '../types/weather';

const base: SavedLocation = {
  id: '1',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.5,
  units: 'metric',
  status: 'success',
  weather: { tempC: 5, code: 0, fetchedAt: 1 },
};

describe('SavedLocations', () => {
  it('shows empty message when list empty', () => {
    render(<SavedLocations locations={[]} onRemove={vi.fn()} onRefetch={vi.fn()} />);
    expect(screen.getByText(/no saved/iu)).toBeInTheDocument();
  });

  it('renders item, refetch, and remove', async () => {
    const onRemove = vi.fn();
    const onRefetch = vi.fn();
    render(<SavedLocations locations={[base]} onRemove={onRemove} onRefetch={onRefetch} />);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /refetch/iu }));
    await userEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(onRefetch).toHaveBeenCalledWith('1');
    expect(onRemove).toHaveBeenCalledWith('1');
  });

  it('renders loading state', () => {
    render(
      <SavedLocations
        locations={[{ ...base, status: 'loading' }]}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
      />,
    );
    expect(screen.getByText(/loading/iu)).toBeInTheDocument();
  });

  it('renders error state', () => {
    render(
      <SavedLocations
        locations={[{ ...base, status: 'error', error: 'Boom' }]}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
      />,
    );
    expect(screen.getByText(/boom/iu)).toBeInTheDocument();
  });
});
