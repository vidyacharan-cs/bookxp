import React from 'react';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl mb-8">📖</div>
        <h1 className="font-serif text-6xl font-bold text-amber-900 mb-4">404</h1>
        <p className="text-2xl text-gray-700 mb-2">Page Not Found</p>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Oops! It seems like you've wandered into an uncharted corner of our bookstore. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors"
          >
            Go Home
          </button>
          <button
            onClick={() => navigate('/books')}
            className="px-8 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg border border-amber-300 transition-colors"
          >
            Browse Books
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
