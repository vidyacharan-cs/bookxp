import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { books } from '../data/books';
import { ReviewCard } from '../components/common';
import { useCart, useUser } from '../store';
import { BookFormat } from '../types';
import { Star, ShoppingCart, Heart, ArrowLeft, Share2 } from 'lucide-react';

export const BookDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookId } = useParams<{ bookId: string }>();
  const [selectedFormat, setSelectedFormat] = React.useState<BookFormat>('Paperback');
  const [quantity, setQuantity] = React.useState(1);
  const [addedToCart, setAddedToCart] = React.useState(false);

  const cart = useCart();
  const user = useUser();
  const isWishlisted = user.isInWishlist(bookId || '');

  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold text-amber-900 mb-4">Book Not Found</h1>
          <button
            onClick={() => navigate('/books')}
            className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded"
          >
            Back to Books
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    cart.addItem(book.id, selectedFormat, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      user.removeFromWishlist(book.id);
    } else {
      user.addToWishlist(book.id);
    }
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      cart.addItem(book.id, selectedFormat, quantity);
    }
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-800 hover:text-amber-900 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Go Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Book Cover */}
          <div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-lg shadow-lg p-12 flex items-center justify-center h-96 sticky top-24 overflow-hidden">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://via.placeholder.com/300x450?text=' + encodeURIComponent(book.title);
                }}
              />
            </div>
          </div>

          {/* Right: Book Details */}
          <div>
            {/* Genre Badge */}
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-900 rounded-full text-sm font-semibold mb-4">
              {book.genre}
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-900 mb-2">
              {book.title}
            </h1>

            {/* Author */}
            <p className="text-2xl text-gray-700 mb-4">{book.author}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className={`${
                      i < Math.floor(book.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xl font-semibold text-gray-700">{book.rating}</span>
              <span className="text-gray-600">({book.reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-8 p-6 bg-amber-50 rounded-lg border-2 border-amber-200">
              <p className="text-5xl font-bold text-amber-900 mb-2">${book.price.toFixed(2)}</p>
              <p className="text-gray-600">Available in {book.format.length} formats</p>
            </div>

            {/* Format Selection */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Select Format:
              </label>
              <div className="grid grid-cols-2 gap-3">
                {book.format.map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setSelectedFormat(fmt)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      selectedFormat === fmt
                        ? 'bg-amber-800 text-white border-2 border-amber-800'
                        : 'bg-gray-100 text-gray-700 border-2 border-gray-200 hover:border-amber-200'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Quantity:
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-lg"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center px-2 py-2 border-2 border-amber-200 rounded-lg font-semibold"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-bold text-lg rounded-lg transition-all flex items-center justify-center gap-2 ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-amber-800 hover:bg-amber-900 text-white'
                }`}
              >
                <ShoppingCart size={24} />
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <button
                onClick={handleCheckout}
                className="flex-1 py-4 font-bold text-lg rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-300 transition-all"
              >
                Buy Now
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`w-16 py-4 font-bold rounded-lg transition-all flex items-center justify-center ${
                  isWishlisted
                    ? 'bg-red-100 text-red-600 border-2 border-red-300'
                    : 'bg-gray-100 text-gray-600 border-2 border-gray-300 hover:border-red-300'
                }`}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Share Button */}
            <button className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Share2 size={18} />
              Share This Book
            </button>

            {/* Book Info */}
            <div className="mt-8 grid grid-cols-2 gap-4 pt-8 border-t border-amber-200">
              <div>
                <p className="text-sm text-gray-600">ISBN</p>
                <p className="font-semibold text-gray-900">{book.isbn}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Published</p>
                <p className="font-semibold text-gray-900">{book.publishedYear}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Pages</p>
                <p className="font-semibold text-gray-900">{book.pageCount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Genre</p>
                <p className="font-semibold text-gray-900">{book.genre}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Author Bio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          {/* Description */}
          <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100">
            <h2 className="font-serif text-2xl font-bold text-amber-900 mb-4">About This Book</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{book.description}</p>
          </div>

          {/* Author Bio */}
          <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100">
            <h2 className="font-serif text-2xl font-bold text-amber-900 mb-4">About the Author</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{book.authorBio}</p>
            <button
              onClick={() => {
                window.scrollTo(0, 0);
                navigate('/books');
              }}
              className="mt-4 px-4 py-2 text-amber-800 hover:text-amber-900 font-semibold underline"
            >
              View more books by {book.author}
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-amber-900 mb-8">
            Customer Reviews ({book.reviews.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {book.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        {/* Related Books */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-amber-900 mb-8">Related Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books
              .filter((b) => b.genre === book.genre && b.id !== book.id)
              .slice(0, 4)
              .map((relatedBook) => (
                <button
                  key={relatedBook.id}
                  onClick={() => navigate(`/books/${relatedBook.id}`)}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-amber-100 overflow-hidden"
                >
                  <div className="bg-gradient-to-br from-amber-50 to-orange-100 h-40 flex items-center justify-center overflow-hidden">
                    <img
                      src={relatedBook.coverImage}
                      alt={relatedBook.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://via.placeholder.com/140x200?text=' + encodeURIComponent(relatedBook.title.substring(0, 10));
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-serif font-bold text-gray-900 line-clamp-2">
                      {relatedBook.title}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{relatedBook.author}</p>
                    <p className="font-bold text-amber-900">${relatedBook.price.toFixed(2)}</p>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
