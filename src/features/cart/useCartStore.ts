import { create } from 'zustand';
import type { CartItem } from './types';
import type { Product } from '../products/types';
import { MOCK_PRODUCTS } from '../products/mockData';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, quantity?: number, selectedFinish?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
}

const INITIAL_ITEMS: CartItem[] = [
  {
    id: 'cart-item-1',
    product: MOCK_PRODUCTS[0],
    quantity: 1,
    selectedFinish: 'Raw Metal Sinter (Titanium Grade 5)',
    priceAtAddition: 450.00,
  },
  {
    id: 'cart-item-2',
    product: MOCK_PRODUCTS[1],
    quantity: 2,
    selectedFinish: 'Matte Onyx Black (Carbon Polymer)',
    priceAtAddition: 180.00,
  },
];

export const useCartStore = create<CartState>((set, get) => ({
  items: INITIAL_ITEMS,
  isOpen: false,
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  addItem: (product, quantity = 1, selectedFinish) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === product.id && i.selectedFinish === selectedFinish
      );

      if (existingIndex > -1) {
        const updated = [...state.items];
        updated[existingIndex].quantity += quantity;
        return { items: updated, isOpen: true };
      }

      const newItem: CartItem = {
        id: `cart-${product.id}-${Date.now()}`,
        product,
        quantity,
        selectedFinish: selectedFinish || product.material,
        priceAtAddition: product.price,
      };

      return { items: [...state.items, newItem], isOpen: true };
    });
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    }));
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  getSubtotal: () => {
    return get().items.reduce(
      (sum, item) => sum + item.priceAtAddition * item.quantity,
      0
    );
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
