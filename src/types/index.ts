export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  rating: number;
  reviews: Review[];
  genre: string;
  format: BookFormat[];
  coverImage: string;
  description: string;
  authorBio: string;
  isbn: string;
  publishedYear: number;
  pageCount: number;
  featured?: boolean;
  bestseller?: boolean;
}

export type BookFormat = 'Paperback' | 'Hardcover' | 'eBook';

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface CartItem {
  bookId: string;
  book: Book;
  quantity: number;
  format: BookFormat;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  preferences: UserPreferences;
  orderHistory: Order[];
  wishlist: string[];
}

export interface UserPreferences {
  favoriteGenres: string[];
  favoriteAuthors: string[];
  preferredFormat: BookFormat;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'shipped';
}

export interface FilterOptions {
  priceRange: [number, number];
  minRating: number;
  selectedAuthors: string[];
  selectedFormats: BookFormat[];
}
