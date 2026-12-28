import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from './cartStore';

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it('adds a new item with quantity 1', () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('increments quantity when adding existing item', () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('removes item when quantity set to 0', () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    useCartStore.getState().updateQuantity(1, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('computes total correctly', () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    useCartStore.getState().addItem({ id: 2, title: 'B', price: 20 });
    useCartStore.getState().updateQuantity(1, 3);
    const total = useCartStore.getState().items.reduce((s, iu) => s + iu.price * iu.quantity, 0);
    expect(total).toBe(50);
  });
});
