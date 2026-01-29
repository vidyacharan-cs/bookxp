// Utility functions for BookXP

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const calculateDiscount = (original: number, discounted: number): number => {
  return Math.round(((original - discounted) / original) * 100);
};

export const getTaxAmount = (amount: number, taxRate: number = 0.08): number => {
  return parseFloat((amount * taxRate).toFixed(2));
};

export const getShippingCost = (orderTotal: number, freeShippingThreshold: number = 50): number => {
  return orderTotal >= freeShippingThreshold ? 0 : 9.99;
};

export const calculateOrderTotal = (
  subtotal: number,
  taxRate: number = 0.08,
  freeShippingThreshold: number = 50,
): { subtotal: number; tax: number; shipping: number; total: number } => {
  const tax = getTaxAmount(subtotal, taxRate);
  const shipping = getShippingCost(subtotal, freeShippingThreshold);
  const total = parseFloat((subtotal + tax + shipping).toFixed(2));

  return { subtotal, tax, shipping, total };
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();
};

export const getRatingColor = (rating: number): string => {
  if (rating >= 4.7) return 'text-green-600';
  if (rating >= 4.3) return 'text-blue-600';
  if (rating >= 4) return 'text-yellow-600';
  return 'text-orange-600';
};

export const sortBooks = (
  books: any[],
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest',
) => {
  const sorted = [...books];
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => b.publishedYear - a.publishedYear);
    default:
      return sorted;
  }
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number,
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      func(...args);
    }
  };
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const getPercentageDiscount = (original: number, discounted: number): number => {
  return Math.round(((original - discounted) / original) * 100);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const groupBy = <T, K extends PropertyKey>(
  array: T[],
  key: (item: T) => K,
): Record<K, T[]> => {
  return array.reduce(
    (result, item) => {
      const groupKey = key(item);
      (result[groupKey] = result[groupKey] || []).push(item);
      return result;
    },
    {} as Record<K, T[]>,
  );
};
