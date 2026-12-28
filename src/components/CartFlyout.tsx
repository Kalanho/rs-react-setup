import { useCartStore, selectCartCount, selectCartTotal } from '../store/cartStore';

export function CartFlyout() {
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCartCount);
  const total = useCartStore(selectCartTotal);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <aside data-testid="cart-flyout">
      <h2>Cart ({count})</h2>
      <p data-testid="cart-total">Total: ${total.toFixed(2)}</p>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.title}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span data-testid={`qty-${item.id}`}>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => removeItem(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
