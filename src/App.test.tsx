import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { EMPTY_RESPONSE } from './types/character';

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(EMPTY_RESPONSE),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the shared layout navigation', async () => {
    render(<App />);
    expect(await screen.findByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  });
});
