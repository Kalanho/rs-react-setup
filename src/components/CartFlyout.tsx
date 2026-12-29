import { useState } from 'react';
import { useCartStore, selectCartCount, selectCartTotal, type CartItem } from '../store/cartStore';

interface CartItemRowProps {
  item: CartItem;
  onDecrease: (id: number, quantity: number) => void;
  onIncrease: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

function CartItemRow({ item, onDecrease, onIncrease, onRemove }: CartItemRowProps) {
  return (
    <li>
      {item.image && <img src={item.image} alt={item.title} width={48} height={48} />}
      <span>{item.title}</span>
      <button onClick={() => onDecrease(item.id, item.quantity - 1)}>-</button>
      <span data-testid={`qty-${item.id}`}>{item.quantity}</span>
      <button onClick={() => onIncrease(item.id, item.quantity + 1)}>+</button>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

export function CartFlyout() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCartCount);
  const total = useCartStore(selectCartTotal);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <>
      <button className="cart-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle cart">
        🛒 {count}
      </button>

      <aside className={`cart-drawer ${open ? 'open' : ''}`} data-testid="cart-flyout">
        <div className="cart-header">
          <h2>Cart ({count})</h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </div>

        <p data-testid="cart-total">Total: ${total.toFixed(2)}</p>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onDecrease={updateQuantity}
                onIncrease={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </ul>
        )}
      </aside>
    </>
  );
}
