import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('./components/ProductList', () => ({
  ProductList: () => <div data-testid="product-list" />,
}));

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders navigation links', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  });

  it('renders the cart flyout', () => {
    render(<App />);
    expect(screen.getByTestId('cart-flyout')).toBeInTheDocument();
    expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $0.00');
  });
});
