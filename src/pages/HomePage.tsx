import React from 'react';
import { useNavigate } from 'react-router-dom';
import { genres, getFeaturedBooks, getBestsellerBooks, getRandomBooks } from '../data/books';
import { Carousel } from '../components/common/Carousel';
import { BookCard } from '../components/common';
import { ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const featuredBooks = getFeaturedBooks();
  const bestsellerBooks = getBestsellerBooks();
  const editorsPicks = getRandomBooks(4);

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-amber-900 mb-4">
              Discover Your Next Favorite Book
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Explore thousands of books across every genre. Personalized recommendations. Fast shipping. Join BookXP today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/genres')}
                className="px-8 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Browse Genres <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate('/books')}
                className="px-8 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg transition-colors duration-200 border border-amber-300"
              >
                Best Sellers
              </button>
              <button
                onClick={() => navigate('/personalized')}
                className="px-8 py-3 bg-white hover:bg-gray-50 text-amber-900 font-bold rounded-lg transition-colors duration-200 border border-amber-300"
              >
                Personalized Picks
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Genres */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-amber-900 mb-2">Explore Genres</h2>
            <p className="text-gray-600">Find books across all your favorite categories</p>
          </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {genres.map((genre) => (
              <button
                key={genre.id}
                onClick={() => navigate(`/genres/${genre.id}`)}
                className="group bg-white hover:shadow-lg rounded-lg shadow-md p-6 transition-all duration-300 border border-amber-100 hover:border-amber-300"
              >
                <div className="mb-3 group-hover:scale-110 transition-transform">
                  <img
                    src={genre.icon}
                    alt={genre.name}
                    className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded object-cover"
                    onError={(e) => ((e.currentTarget as HTMLImageElement).src = 'https://via.placeholder.com/80')}
                  />
                </div>
                <h3 className="font-serif font-bold text-gray-900 text-center group-hover:text-amber-900">
                  {genre.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-amber-900 mb-2">Best Sellers</h2>
            <p className="text-gray-600 mb-8">The most loved books this month</p>
          </div>

          <Carousel books={bestsellerBooks} onBookClick={(id) => navigate(`/books/${id}`)} />

          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/books')}
              className="px-8 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg transition-colors duration-200 border border-amber-300"
            >
              View All Best Sellers
            </button>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-amber-900 mb-2">Featured Selections</h2>
            <p className="text-gray-600 mb-8">Handpicked by our editors</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={(id) => navigate(`/books/${id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editor's Picks */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50 to-cream">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-amber-900 mb-2">Editor's Picks</h2>
            <p className="text-gray-600 mb-8">Curated collection of must-read books</p>
          </div>

          <Carousel books={editorsPicks} onBookClick={(id) => navigate(`/books/${id}`)} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-white mb-4">Join the Book Community</h2>
          <p className="text-amber-100 text-lg mb-8">
            Sign up to get personalized book recommendations, exclusive deals, and early access to new releases.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-white hover:bg-cream text-amber-900 font-bold rounded-lg transition-colors duration-200"
          >
            Create Your Profile
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
