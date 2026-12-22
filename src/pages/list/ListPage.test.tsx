import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ListPage } from './ListPage';

const mockResponse = {
  info: { count: 40, pages: 2, next: null, prev: null },
  results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '' }],
};

function renderList(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<ListPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ListPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockResponse),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders list and pagination after load', async () => {
    renderList();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next/iu })).toBeInTheDocument();
  });

  it('updates URL page param when Next clicked', async () => {
    const user = userEvent.setup();
    renderList('/?page=1');

    await screen.findByText('Rick Sanchez');
    await user.click(screen.getByRole('button', { name: /next/iu }));

    await waitFor(() => {
      expect(screen.getByText(/page 2 of 2/iu)).toBeInTheDocument();
    });
  });
});
