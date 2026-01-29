import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { genres, getBooksByGenre } from '../data/books';
import { BookCard } from '../components/common';
import { ArrowLeft } from 'lucide-react';

export const GenresPage: React.FC = () => {
  const navigate = useNavigate();
  const { genreId } = useParams();

  // If genreId is provided, show books in that genre
  if (genreId) {
    const genre = genres.find((g) => g.id === genreId);
    const booksInGenre = getBooksByGenre(genre?.name || '');

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/genres')}
          className="flex items-center gap-2 text-amber-800 hover:text-amber-900 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Genres
        </button>

        {/* Genre Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="mr-4">
              <img
                src={genre?.icon}
                alt={genre?.name}
                className="w-16 h-16 md:w-20 md:h-20 rounded object-cover"
                onError={(e) => ((e.currentTarget as HTMLImageElement).src = 'https://via.placeholder.com/80')}
              />
            </div>
            <div>
              <h1 className="font-serif text-5xl font-bold text-amber-900">{genre?.name}</h1>
              <p className="text-gray-600 text-lg">
                {booksInGenre.length} books available in this category
              </p>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {booksInGenre.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {booksInGenre.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={(id) => navigate(`/books/${id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No books found in this genre.</p>
          </div>
        )}
      </div>
    );
  }

  // Show all genres
  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-serif text-5xl font-bold text-amber-900 mb-4">Browse by Genre</h1>
          <p className="text-xl text-gray-600">
            Explore our collection across all genres. Click any genre to see available books.
          </p>
        </div>

        {/* Genres Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {genres.map((genre) => {
            const genreBookCount = getBooksByGenre(genre.name).length;
            return (
              <button
                key={genre.id}
                onClick={() => navigate(`/genres/${genre.id}`)}
                className="group bg-white hover:shadow-2xl shadow-lg rounded-lg p-12 transition-all duration-300 border-4 border-amber-200 hover:border-amber-400"
              >
                <div className="mb-6 group-hover:scale-125 transition-transform">
                  <img
                    src={genre.icon}
                    alt={genre.name}
                    className="w-20 h-20 md:w-24 md:h-24 mx-auto rounded object-cover"
                    onError={(e) => ((e.currentTarget as HTMLImageElement).src = 'https://via.placeholder.com/96')}
                  />
                </div>
                <h2 className="font-serif text-3xl font-bold text-amber-900 mb-2 group-hover:text-amber-800">
                  {genre.name}
                </h2>
                <p className="text-gray-600 text-lg">
                  {genreBookCount} {genreBookCount === 1 ? 'book' : 'books'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-12 border border-amber-200">
          <h2 className="font-serif text-2xl font-bold text-amber-900 mb-4">Why Browse by Genre?</h2>
          <ul className="text-gray-700 space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-2xl">📚</span>
              <span>Find books that match your interests and preferences</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">⭐</span>
              <span>Discover highly-rated books in categories you love</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <span>Get curated recommendations from our editors</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <span>Explore new authors and expand your reading horizons</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GenresPage;
