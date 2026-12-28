import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartFlyout } from './CartFlyout';
import { useCartStore } from '../store/cartStore';

describe('CartFlyout', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it('shows empty cart', () => {
    render(<CartFlyout />);
    expect(screen.getByTestId('cart-flyout')).toHaveTextContent('Cart (0)');
  });

  it('increments and decrements quantity', async () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    render(<CartFlyout />);
    await userEvent.click(screen.getByRole('button', { name: '+' }));
    expect(useCartStore.getState().items[0].quantity).toBe(2);
    await userEvent.click(screen.getByRole('button', { name: '-' }));
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('removes item', async () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 10 });
    render(<CartFlyout />);
    await userEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
