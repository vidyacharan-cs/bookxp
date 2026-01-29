import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../store';
import { genres, books, getBooksByGenre } from '../data/books';
import { BookCard } from '../components/common';
import { Heart, Package, Settings } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useUser();
  const [activeTab, setActiveTab] = React.useState<'profile' | 'preferences' | 'orders' | 'wishlist'>(
    'profile',
  );
  const [editingPreferences, setEditingPreferences] = React.useState(false);
  const [tempPreferences, setTempPreferences] = React.useState(user.user.preferences);

  // Get personalized recommendations
  const recommendedBooks = user.user.preferences.favoriteGenres
    .flatMap((genreName) => getBooksByGenre(genreName))
    .filter((book, index, self) => self.findIndex((b) => b.id === book.id) === index)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  const wishlistBooks = books.filter((b) => user.user.wishlist.includes(b.id));

  const handleSavePreferences = () => {
    user.updatePreferences(tempPreferences);
    setEditingPreferences(false);
  };

  const toggleGenrePreference = (genreName: string) => {
    setTempPreferences((prev) => ({
      ...prev,
      favoriteGenres: prev.favoriteGenres.includes(genreName)
        ? prev.favoriteGenres.filter((g) => g !== genreName)
        : [...prev.favoriteGenres, genreName],
    }));
  };

  const toggleAuthorPreference = (authorName: string) => {
    setTempPreferences((prev) => ({
      ...prev,
      favoriteAuthors: prev.favoriteAuthors.includes(authorName)
        ? prev.favoriteAuthors.filter((a) => a !== authorName)
        : [...prev.favoriteAuthors, authorName],
    }));
  };

  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* User Header */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-50 p-8 rounded-lg shadow-md border border-amber-200 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-5xl font-bold text-amber-900 mb-2">Welcome back, {user.user.name}!</h1>
              <p className="text-gray-600">{user.user.email}</p>
            </div>
            <div className="hidden md:block text-8xl">👋</div>
          </div>
        </div>

        {/* Spotlight: requested books */}
        {
          // spotlight specific books requested by the user
        }
        <div className="bg-white rounded-lg shadow-md border border-amber-100 mb-8 p-6">
          <h2 className="font-serif text-2xl font-bold text-amber-900 mb-4">Spotlight Picks</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {(() => {
              const spotlightIds = ['b11', 'b12', 'b2', 'b3'];
              const spotlightBooks = books.filter((b) => spotlightIds.includes(b.id));
              return spotlightBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={(id) => navigate(`/books/${id}`)}
                  isWishlisted={user.isInWishlist(book.id)}
                  onWishlistToggle={(id) => {
                    if (user.isInWishlist(id)) user.removeFromWishlist(id);
                    else user.addToWishlist(id);
                  }}
                />
              ));
            })()}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md border border-amber-100 mb-8">
          <div className="flex flex-wrap border-b border-amber-200">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-2 px-6 py-4 font-bold transition-colors ${
                activeTab === 'profile'
                  ? 'text-amber-900 border-b-4 border-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
            >
              <Settings size={20} /> Profile
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`flex items-center gap-2 px-6 py-4 font-bold transition-colors ${
                activeTab === 'preferences'
                  ? 'text-amber-900 border-b-4 border-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
            >
              <Heart size={20} /> Preferences
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-2 px-6 py-4 font-bold transition-colors ${
                activeTab === 'wishlist'
                  ? 'text-amber-900 border-b-4 border-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
            >
              <Heart size={20} /> Wishlist ({wishlistBooks.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-6 py-4 font-bold transition-colors ${
                activeTab === 'orders'
                  ? 'text-amber-900 border-b-4 border-amber-800'
                  : 'text-gray-600 hover:text-amber-800'
              }`}
            >
              <Package size={20} /> Orders ({user.user.orderHistory.length})
            </button>
          </div>

          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="font-serif text-3xl font-bold text-amber-900 mb-8">Profile Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-gradient-to-br from-amber-50 to-cream p-6 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-600 mb-1">Full Name</p>
                    <p className="text-2xl font-bold text-amber-900">{user.user.name}</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-cream p-6 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-600 mb-1">Email Address</p>
                    <p className="text-2xl font-bold text-amber-900">{user.user.email}</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-cream p-6 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-600 mb-1">Member Since</p>
                    <p className="text-2xl font-bold text-amber-900">January 2024</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-cream p-6 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold text-amber-900">{user.user.orderHistory.length}</p>
                  </div>
                </div>

                <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
                  <h3 className="font-bold text-amber-900 mb-4">Account Actions</h3>
                  <div className="flex gap-4">
                    <button className="px-6 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold rounded transition-colors">
                      Edit Profile
                    </button>
                    <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded transition-colors">
                      Change Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-amber-900">Reading Preferences</h2>
                  {!editingPreferences && (
                    <button
                      onClick={() => setEditingPreferences(true)}
                      className="px-6 py-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded transition-colors"
                    >
                      Edit
                    </button>
                  )}
                </div>

                <p className="text-gray-600 mb-8">
                  Help us personalize your experience by telling us your preferences.
                </p>

                {editingPreferences ? (
                  <>
                    {/* Edit Mode */}
                    <div className="mb-8">
                      <h3 className="font-serif text-xl font-bold text-amber-900 mb-4">Favorite Genres</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {genres.map((genre) => (
                          <button
                            key={genre.id}
                            onClick={() => toggleGenrePreference(genre.name)}
                            className={`p-4 rounded-lg font-bold transition-all ${
                              tempPreferences.favoriteGenres.includes(genre.name)
                                ? 'bg-amber-800 text-white border-2 border-amber-800'
                                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:border-amber-200'
                            }`}
                          >
                            <img
                              src={genre.icon}
                              alt={genre.name}
                              className="w-8 h-8 inline-block mr-2 rounded object-cover"
                              onError={(e) => ((e.currentTarget as HTMLImageElement).src = 'https://via.placeholder.com/32')}
                            />
                            {genre.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="font-serif text-xl font-bold text-amber-900 mb-4">Favorite Authors</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {books
                          .map((b) => b.author)
                          .filter((a, i, arr) => arr.indexOf(a) === i)
                          .map((author) => (
                            <button
                              key={author}
                              onClick={() => toggleAuthorPreference(author)}
                              className={`p-3 rounded-lg font-semibold transition-all text-left ${
                                tempPreferences.favoriteAuthors.includes(author)
                                  ? 'bg-amber-800 text-white border-2 border-amber-800'
                                  : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:border-amber-200'
                              }`}
                            >
                              {author}
                            </button>
                          ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="font-serif text-xl font-bold text-amber-900 mb-4">Preferred Format</h3>
                      <div className="grid grid-cols-3 gap-3">
                        {['Paperback', 'Hardcover', 'eBook'].map((format) => (
                          <button
                            key={format}
                            onClick={() =>
                              setTempPreferences((prev) => ({
                                ...prev,
                                preferredFormat: format as any,
                              }))
                            }
                            className={`p-4 rounded-lg font-bold transition-all ${
                              tempPreferences.preferredFormat === format
                                ? 'bg-amber-800 text-white border-2 border-amber-800'
                                : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:border-amber-200'
                            }`}
                          >
                            {format}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={handleSavePreferences}
                        className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded transition-colors"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => {
                          setEditingPreferences(false);
                          setTempPreferences(user.user.preferences);
                        }}
                        className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* View Mode */}
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-bold text-amber-900 mb-3">Selected Genres</h3>
                        {tempPreferences.favoriteGenres.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {tempPreferences.favoriteGenres.map((genre) => (
                              <span
                                key={genre}
                                className="px-4 py-2 bg-amber-100 text-amber-900 rounded-full font-semibold"
                              >
                                {genre}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-600">No genres selected yet</p>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-amber-900 mb-3">Favorite Authors</h3>
                        {tempPreferences.favoriteAuthors.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {tempPreferences.favoriteAuthors.map((author) => (
                              <span key={author} className="px-4 py-2 bg-blue-100 text-blue-900 rounded-full font-semibold">
                                {author}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-600">No favorite authors selected yet</p>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-amber-900 mb-3">Preferred Format</h3>
                        <p className="text-lg font-semibold text-amber-800">
                          {tempPreferences.preferredFormat}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* Recommended Books */}
                {recommendedBooks.length > 0 && !editingPreferences && (
                  <div className="mt-12 pt-12 border-t border-amber-200">
                    <h3 className="font-serif text-2xl font-bold text-amber-900 mb-6">
                      Recommended For You
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {recommendedBooks.map((book) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          onViewDetails={(id) => navigate(`/books/${id}`)}
                          isWishlisted={user.isInWishlist(book.id)}
                          onWishlistToggle={(id) => {
                            if (user.isInWishlist(id)) {
                              user.removeFromWishlist(id);
                            } else {
                              user.addToWishlist(id);
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="font-serif text-3xl font-bold text-amber-900 mb-8">My Wishlist</h2>

                {wishlistBooks.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {wishlistBooks.map((book) => (
                      <BookCard
                        key={book.id}
                        book={book}
                        onViewDetails={(id) => navigate(`/books/${id}`)}
                        isWishlisted={true}
                        onWishlistToggle={(id) => user.removeFromWishlist(id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white rounded-lg border border-amber-100">
                    <p className="text-2xl text-gray-600 mb-6">Your wishlist is empty</p>
                    <button
                      onClick={() => navigate('/books')}
                      className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded transition-colors"
                    >
                      Browse Books
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="font-serif text-3xl font-bold text-amber-900 mb-8">Order History</h2>

                {user.user.orderHistory.length > 0 ? (
                  <div className="space-y-6">
                    {user.user.orderHistory
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((order) => (
                        <div
                          key={order.id}
                          className="bg-white p-6 rounded-lg shadow-md border border-amber-100"
                        >
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 pb-4 border-b border-amber-200">
                            <div>
                              <p className="text-sm text-gray-600">Order Number</p>
                              <p className="font-bold text-lg text-amber-900">{order.id}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Order Date</p>
                              <p className="font-bold text-lg text-amber-900">{order.date}</p>
                            </div>
                          </div>

                          <div className="mb-4">
                            <p className="font-bold text-gray-900 mb-3">Items:</p>
                            <div className="space-y-2">
                              {order.items.map((item) => (
                                <div
                                  key={`${item.bookId}-${item.format}`}
                                  className="flex justify-between text-gray-700 bg-gray-50 p-3 rounded"
                                >
                                  <span>
                                    {item.book.title} ({item.format}) x{item.quantity}
                                  </span>
                                  <span className="font-semibold">
                                    ${(item.book.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                            <div>
                              <p className="text-sm text-gray-600">Status</p>
                              <p className="font-bold text-green-600 text-lg capitalize">
                                {order.status}
                              </p>
                            </div>
                            <div className="text-right mt-4 md:mt-0">
                              <p className="text-sm text-gray-600">Order Total</p>
                              <p className="font-bold text-2xl text-amber-900">${order.total.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white rounded-lg border border-amber-100">
                    <p className="text-2xl text-gray-600 mb-6">No orders yet</p>
                    <button
                      onClick={() => navigate('/books')}
                      className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded transition-colors"
                    >
                      Start Shopping
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Personalization Info */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 border border-amber-200">
          <h2 className="font-serif text-2xl font-bold text-amber-900 mb-4">🎯 About DXP</h2>
          <p className="text-gray-700 leading-relaxed">
            BookXP is a Digital Experience Platform (DXP) that combines content management, e-commerce, and
            personalization. Your preferences help us recommend books you'll love, track your reading habits,
            and create a personalized bookstore experience. All your data is stored securely and never shared.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
