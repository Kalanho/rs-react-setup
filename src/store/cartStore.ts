import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

export type CartProduct = Omit<CartItem, 'quantity'>;

interface CartState {
  items: CartItem[];
  addItem: (product: CartProduct) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

const incrementItem = (item: CartItem): CartItem => ({
  ...item,
  quantity: item.quantity + 1,
});

const withQuantity = (item: CartItem, quantity: number): CartItem => ({
  ...item,
  quantity,
});

const updateOrRemove = (items: CartItem[], id: number, quantity: number): CartItem[] => {
  if (quantity <= 0) {
    return items.filter((item) => item.id !== id);
  }
  return items.map((item) => (item.id === id ? withQuantity(item, quantity) : item));
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);
          return {
            items: exists
              ? state.items.map((item) => (item.id === product.id ? incrementItem(item) : item))
              : [...state.items, { ...product, quantity: 1 }],
          };
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: updateOrRemove(state.items, id, quantity),
        })),
    }),
    { name: 'mini-shop-cart' },
  ),
);

export const selectCartCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const selectCartItems = (state: CartState): CartItem[] => state.items;
