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
          <img src={p.image} alt={p.title} width={80} height={80} loading="lazy" />
          <div className="product-info">
            <span className="product-title">{p.title}</span>
            <span className="product-price">${p.price}</span>
          </div>
          <button
            onClick={() => addItem({ id: p.id, title: p.title, price: p.price, image: p.image })}
          >
            Add to cart
          </button>
        </li>
      ))}
    </ul>
  );
}
