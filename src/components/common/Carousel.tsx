import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Book } from '../../types';

interface CarouselProps {
  books: Book[];
  onBookClick?: (bookId: string) => void;
}

export const Carousel: React.FC<CarouselProps> = ({ books, onBookClick }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const visibleCount = 4;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(books.length / visibleCount));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + Math.ceil(books.length / visibleCount)) % Math.ceil(books.length / visibleCount),
    );
  };

  const displayedBooks = books.slice(currentIndex * visibleCount, (currentIndex + 1) * visibleCount);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayedBooks.map((book) => (
          <div
            key={book.id}
            onClick={() => onBookClick?.(book.id)}
            className="cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-amber-100"
          >
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 h-40 flex items-center justify-center text-5xl overflow-hidden">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/140x200?text=' + encodeURIComponent(book.title.substring(0, 10));
                }}
              />
            </div>
            <div className="p-3">
              <h4 className="font-serif font-semibold text-gray-900 line-clamp-1">{book.title}</h4>
              <p className="text-xs text-gray-600 mb-2">{book.author}</p>
              <p className="text-sm font-bold text-amber-900">${book.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      {books.length > visibleCount && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-amber-800 hover:bg-amber-900 text-white p-2 rounded-full transition-colors hidden lg:flex items-center justify-center"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-amber-800 hover:bg-amber-900 text-white p-2 rounded-full transition-colors hidden lg:flex items-center justify-center"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default Carousel;
