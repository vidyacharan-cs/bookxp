import React from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Book, BookFormat } from '../../types';
import { useCart } from '../../store';

interface BookCardProps {
  book: Book;
  onViewDetails: (bookId: string) => void;
  isWishlisted?: boolean;
  onWishlistToggle?: (bookId: string) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  onViewDetails,
  isWishlisted,
  onWishlistToggle,
}) => {
  const cart = useCart();
  const [selectedFormat, setSelectedFormat] = React.useState<BookFormat>(book.format[0]);
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    cart.addItem(book.id, selectedFormat, quantity);
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-amber-100">
      {/* Cover Image */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-100 h-48 flex items-center justify-center text-6xl hover:scale-105 transition-transform duration-300 overflow-hidden">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://via.placeholder.com/160x240?text=' + encodeURIComponent(book.title.substring(0, 15));
          }}
        />
      </div>

      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`${
                  i < Math.floor(book.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-1">{book.rating}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-amber-800 cursor-pointer transition-colors">
          {book.title}
        </h3>

        {/* Author */}
        <p className="text-sm text-gray-600 mb-3">{book.author}</p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-bold text-amber-900">${book.price.toFixed(2)}</span>
          <span className="text-xs text-gray-500">(Paperback)</span>
        </div>

        {/* Format Select */}
        <div className="mb-3">
          <label className="text-xs font-semibold text-gray-700 block mb-1">Format:</label>
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value as BookFormat)}
            className="w-full px-2 py-1 text-sm border border-amber-200 rounded bg-cream focus:outline-none focus:border-amber-400"
          >
            {book.format.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(book.id);
            }}
            className="flex-1 px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold rounded transition-colors duration-200 text-sm"
          >
            Details
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 px-3 py-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded transition-colors duration-200 flex items-center justify-center gap-1 text-sm"
          >
            <ShoppingCart size={16} />
            Add
          </button>
          {onWishlistToggle && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onWishlistToggle(book.id);
              }}
              className={`px-3 py-2 rounded transition-colors duration-200 ${
                isWishlisted
                  ? 'bg-red-100 text-red-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;
