import React from 'react';
import { useNavigate } from 'react-router-dom';
import { books } from '../data/books';
import { BookCard } from '../components/common';
import { FilterPanel } from '../components/common/FilterPanel';
import { FilterOptions } from '../types';

export const BooksPage: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = React.useState<FilterOptions>({
    priceRange: [0, 30],
    minRating: 0,
    selectedAuthors: [],
    selectedFormats: [],
  });
  const [searchQuery, setSearchQuery] = React.useState('');

  // Get unique authors
  const uniqueAuthors = Array.from(new Set(books.map((b) => b.author))).sort();

  // Filter books based on filters and search
  const filteredBooks = books.filter((book) => {
    const matchesPrice = book.price >= filters.priceRange[0] && book.price <= filters.priceRange[1];
    const matchesRating = book.rating >= filters.minRating;
    const matchesAuthor =
      filters.selectedAuthors.length === 0 || filters.selectedAuthors.includes(book.author);
    const matchesFormat =
      filters.selectedFormats.length === 0 ||
      book.format.some((fmt) => filters.selectedFormats.includes(fmt));
    const matchesSearch =
      searchQuery === '' ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesPrice && matchesRating && matchesAuthor && matchesFormat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="font-serif text-5xl font-bold text-amber-900 mb-4">Browse All Books</h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover {filteredBooks.length} books matching your preferences
          </p>

          {/* Search Bar */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none text-lg"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFilterChange={setFilters}
              authors={uniqueAuthors}
            />
          </aside>

          {/* Books Grid */}
          <div className="flex-1">
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onViewDetails={(id) => navigate(`/books/${id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg shadow-md border border-amber-100">
                <p className="text-2xl text-gray-600 mb-4">No books found</p>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={() => {
                    setFilters({
                      priceRange: [0, 30],
                      minRating: 0,
                      selectedAuthors: [],
                      selectedFormats: [],
                    });
                    setSearchQuery('');
                  }}
                  className="px-6 py-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Results Info */}
            {filteredBooks.length > 0 && (
              <div className="mt-8 p-6 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-center text-gray-700">
                  <span className="font-bold text-amber-900">{filteredBooks.length}</span> books found
                  {searchQuery && ` matching "${searchQuery}"`}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BooksPage;
