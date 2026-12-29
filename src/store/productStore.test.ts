import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useProductStore } from './productStore';

describe('productStore', () => {
  beforeEach(() => {
    useProductStore.setState({ products: [], loading: false, error: null });
    vi.restoreAllMocks();
  });

  it('fetchProducts loads products', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve([{ id: 1, title: 'A', price: 10, image: '' }]),
      }),
    );
    await useProductStore.getState().fetchProducts();
    expect(useProductStore.getState().products).toHaveLength(1);
    expect(useProductStore.getState().loading).toBe(false);
  });

  it('fetchProducts sets error on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );
    await useProductStore.getState().fetchProducts();
    expect(useProductStore.getState().error).toBe('Failed to fetch');
    expect(useProductStore.getState().loading).toBe(false);
  });
});
