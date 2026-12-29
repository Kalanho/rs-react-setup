import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CatalogPage } from './CatalogPage';
import { useProductStore } from '../store/productStore';

describe('CatalogPage', () => {
  it('renders products from store', () => {
    useProductStore.setState({
      products: [{ id: 1, title: 'A', price: 10, image: '' }],
      loading: false,
      error: null,
      fetchProducts: async () => {},
    });
    render(<CatalogPage />);
    expect(screen.getByText('A')).toBeInTheDocument();
  });
});
