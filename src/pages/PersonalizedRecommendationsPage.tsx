import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../store';
import { getBooksByGenre, books } from '../data/books';
import { BookCard } from '../components/common';
import { ArrowLeft, Heart } from 'lucide-react';

export const PersonalizedRecommendationsPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useUser();

  // Get personalized recommendations based on user preferences
  const recommendedBooks = user.user.preferences.favoriteGenres
    .flatMap((genreName) => getBooksByGenre(genreName))
    .filter((book, index, self) => self.findIndex((b) => b.id === book.id) === index)
    .sort(() => Math.random() - 0.5);

  // Get trending books in favorite genres
  const trendingInFavorites = user.user.preferences.favoriteGenres
    .flatMap((genreName) => getBooksByGenre(genreName))
    .filter((book, index, self) => self.findIndex((b) => b.id === book.id) === index)
    .filter((book) => book.rating >= 4.5)
    .slice(0, 4);

  // Get books by favorite authors
  const booksByFavoriteAuthors = books.filter((book: any) =>
    user.user.preferences.favoriteAuthors.includes(book.author),
  );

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

        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-5xl font-bold text-amber-900 mb-4">
            Personalized for {user.user.name}
          </h1>
          <p className="text-xl text-gray-600">
            Discover books tailored to your reading preferences and favorite genres.
          </p>
        </div>

        {/* Favorite Genres Summary */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-lg border border-amber-200 mb-12">
          <h2 className="font-bold text-amber-900 mb-4">Your Preferences</h2>
          <div className="flex flex-wrap gap-3">
            <div>
              <span className="text-sm text-gray-600">Favorite Genres:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {user.user.preferences.favoriteGenres.map((genre) => (
                  <span key={genre} className="px-3 py-1 bg-amber-800 text-white rounded-full text-sm font-semibold">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {user.user.preferences.favoriteGenres.length === 0 && (
            <p className="text-gray-600">
              Go to your dashboard to set your favorite genres for better recommendations.
            </p>
          )}
        </div>

        {/* Recommended for You Section */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-amber-900 mb-2">
              Recommended for You
            </h2>
            <p className="text-gray-600">
              Based on your favorite genres: {user.user.preferences.favoriteGenres.join(', ')}
            </p>
          </div>

          {recommendedBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedBooks.map((book: any) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={(id: string) => navigate(`/books/${id}`)}
                  isWishlisted={user.isInWishlist(book.id)}
                  onWishlistToggle={(id: string) => {
                    if (user.isInWishlist(id)) {
                      user.removeFromWishlist(id);
                    } else {
                      user.addToWishlist(id);
                    }
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-amber-100">
              <p className="text-gray-600 mb-6">
                No recommendations yet. Update your preferences to get personalized recommendations.
              </p>
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded transition-colors"
              >
                Update Preferences
              </button>
            </div>
          )}
        </section>

        {/* Trending in Your Favorite Genres */}
        {trendingInFavorites.length > 0 && (
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="font-serif text-3xl font-bold text-amber-900 mb-2">
                Trending in Your Favorite Genres
              </h2>
              <p className="text-gray-600">
                Highly-rated books trending right now
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingInFavorites.map((book: any) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={(id: string) => navigate(`/books/${id}`)}
                  isWishlisted={user.isInWishlist(book.id)}
                  onWishlistToggle={(id: string) => {
                    if (user.isInWishlist(id)) {
                      user.removeFromWishlist(id);
                    } else {
                      user.addToWishlist(id);
                    }
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Books by Your Favorite Authors */}
        {booksByFavoriteAuthors.length > 0 && (
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="font-serif text-3xl font-bold text-amber-900 mb-2">
                Books by Your Favorite Authors
              </h2>
              <p className="text-gray-600">
                More from authors you love
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {booksByFavoriteAuthors.map((book: any) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={(id: string) => navigate(`/books/${id}`)}
                  isWishlisted={user.isInWishlist(book.id)}
                  onWishlistToggle={(id: string) => {
                    if (user.isInWishlist(id)) {
                      user.removeFromWishlist(id);
                    } else {
                      user.addToWishlist(id);
                    }
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Suggested New Reads */}
        <section>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-amber-900 mb-2">
              Try Something New
            </h2>
            <p className="text-gray-600">
              Explore books outside your usual choices
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books
              .filter((book: any) => !user.user.preferences.favoriteGenres.includes(book.genre))
              .sort(() => Math.random() - 0.5)
              .slice(0, 4)
              .map((book: any) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={(id: string) => navigate(`/books/${id}`)}
                  isWishlisted={user.isInWishlist(book.id)}
                  onWishlistToggle={(id: string) => {
                    if (user.isInWishlist(id)) {
                      user.removeFromWishlist(id);
                    } else {
                      user.addToWishlist(id);
                    }
                  }}
                />
              ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-100 to-orange-50 p-12 rounded-lg border border-amber-200 text-center">
          <Heart className="mx-auto mb-4 text-red-500" size={32} />
          <h3 className="font-serif text-2xl font-bold text-amber-900 mb-4">
            Personalization Works Better When You Share Your Preferences
          </h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Update your reading preferences in your dashboard to get even more accurate recommendations tailored to your taste.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors"
          >
            Update My Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedRecommendationsPage;
