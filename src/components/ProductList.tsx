import { useEffect } from 'react';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';

export function ProductList() {
  const { products, loading, error, fetchProducts } = useProductStore();
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          <span>{p.title}</span>
          <span>${p.price}</span>
          <button onClick={() => addItem({ id: p.id, title: p.title, price: p.price })}>
            Add to cart
          </button>
        </li>
      ))}
    </ul>
  );
}
