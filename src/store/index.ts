import { create } from 'zustand';
import { CartItem, User, UserPreferences } from '../types';
import { defaultUser, books } from '../data/books';

interface CartState {
  items: CartItem[];
  addItem: (bookId: string, format: string, quantity: number) => void;
  removeItem: (bookId: string, format: string) => void;
  updateQuantity: (bookId: string, format: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getCartItemCount: () => number;
}

interface UserState {
  user: User;
  setUser: (user: User) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  addToWishlist: (bookId: string) => void;
  removeFromWishlist: (bookId: string) => void;
  isInWishlist: (bookId: string) => boolean;
  addOrder: (items: CartItem[], total: number) => void;
}

// Cart Store
export const useCart = create<CartState>((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart') || '[]'),

  addItem: (bookId: string, format: string, quantity: number) =>
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.bookId === bookId && item.format === (format as any),
      );

      let newItems;
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.bookId === bookId && item.format === (format as any)
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        const book = books.find((b) => b.id === bookId);
        if (!book) return state;

        newItems = [
          ...state.items,
          {
            bookId,
            book,
            quantity,
            format: format as any,
          },
        ];
      }

      localStorage.setItem('cart', JSON.stringify(newItems));
      return { items: newItems };
    }),

  removeItem: (bookId: string, format: string) =>
    set((state) => {
      const newItems = state.items.filter(
        (item) => !(item.bookId === bookId && item.format === (format as any)),
      );
      localStorage.setItem('cart', JSON.stringify(newItems));
      return { items: newItems };
    }),

  updateQuantity: (bookId: string, format: string, quantity: number) =>
    set((state) => {
      const newItems = state.items.map((item) =>
        item.bookId === bookId && item.format === (format as any)
          ? { ...item, quantity: Math.max(0, quantity) }
          : item,
      );
      localStorage.setItem('cart', JSON.stringify(newItems));
      return { items: newItems };
    }),

  clearCart: () => {
    localStorage.removeItem('cart');
    set({ items: [] });
  },

  getTotal: () => {
    return get().items.reduce((total, item) => total + item.book.price * item.quantity, 0);
  },

  getCartItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));

// User Store
export const useUser = create<UserState>((set, get) => ({
  user: JSON.parse(localStorage.getItem('user') || JSON.stringify(defaultUser)),

  setUser: (user: User) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user });
  },

  updatePreferences: (preferences: Partial<UserPreferences>) =>
    set((state) => {
      const updatedUser = {
        ...state.user,
        preferences: { ...state.user.preferences, ...preferences },
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    }),

  addToWishlist: (bookId: string) =>
    set((state) => {
      if (state.user.wishlist.includes(bookId)) return state;
      const updatedUser = {
        ...state.user,
        wishlist: [...state.user.wishlist, bookId],
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    }),

  removeFromWishlist: (bookId: string) =>
    set((state) => {
      const updatedUser = {
        ...state.user,
        wishlist: state.user.wishlist.filter((id) => id !== bookId),
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    }),

  isInWishlist: (bookId: string) => {
    return get().user.wishlist.includes(bookId);
  },

  addOrder: (items: CartItem[], total: number) =>
    set((state) => {
      const newOrder = {
        id: `order-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        items,
        total,
        status: 'completed' as const,
      };

      const updatedUser = {
        ...state.user,
        orderHistory: [...state.user.orderHistory, newOrder],
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    }),
}));
