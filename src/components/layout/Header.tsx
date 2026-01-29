import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { useCart, useUser } from '../../store';

export const Header: React.FC = () => {
  const cart = useCart();
  const user = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const cartCount = cart.getCartItemCount();
  const wishlistCount = user.user.wishlist.length;

  return (
    <header className="bg-gradient-to-b from-amber-50 to-cream border-b-2 border-amber-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="text-4xl">📚</div>
            <div className="hidden sm:block">
              <h1 className="font-serif text-2xl font-bold text-amber-900">BookXP</h1>
              <p className="text-xs text-amber-700">Digital Experience</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center flex-1 mx-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-amber-900 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/genres"
              className="text-gray-700 hover:text-amber-900 font-medium transition-colors"
            >
              Genres
            </Link>
            <Link
              to="/books"
              className="text-gray-700 hover:text-amber-900 font-medium transition-colors"
            >
              All Books
            </Link>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-amber-900 font-medium transition-colors"
            >
              Dashboard
            </Link>
          </nav>

          {/* Icons & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Heart (Wishlist) */}
            <Link
              to="/dashboard"
              className="relative p-2 text-gray-700 hover:text-red-600 transition-colors"
              title="Wishlist"
            >
              <Heart size={24} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-amber-900 transition-colors"
              title="Shopping Cart"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-900 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <Link
              to="/dashboard"
              className="p-2 text-gray-700 hover:text-amber-900 transition-colors hidden sm:block"
              title="User Profile"
            >
              <User size={24} />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-amber-900"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-amber-200">
            <div className="flex flex-col gap-2 pt-4">
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/genres"
                className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Genres
              </Link>
              <Link
                to="/books"
                className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Books
              </Link>
              <Link
                to="/dashboard"
                className="block px-4 py-2 text-gray-700 hover:bg-amber-100 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
