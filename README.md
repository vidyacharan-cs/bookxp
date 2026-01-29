# BookXP - Digital Experience Platform (DXP) for Books

A modern, feature-rich Digital Experience Platform built with React, TypeScript, and Tailwind CSS that combines content management, e-commerce, and personalization for a premium bookstore experience.

## 🎯 Project Overview

BookXP is a full-featured DXP demonstration platform showcasing:
- **Content Management**: Browse and manage thousands of books across multiple genres
- **E-Commerce**: Shopping cart, checkout, and order management
- **Personalization**: User preferences, reading profiles, and AI-recommended content
- **Responsive Design**: Beautiful UI optimized for desktop, tablet, and mobile devices

## 🏗️ Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── BookCard.tsx     # Book product card component
│   │   ├── Carousel.tsx     # Book carousel/slider
│   │   ├── FilterPanel.tsx  # Advanced filter controls
│   │   └── ReviewCard.tsx   # Customer review card
│   └── layout/              # Layout components
│       ├── Header.tsx       # Navigation header with cart/wishlist
│       ├── Footer.tsx       # Footer with links and info
│       └── Layout.tsx       # Main layout wrapper
├── pages/                   # Page components
│   ├── HomePage.tsx         # Landing page with hero and featured books
│   ├── GenresPage.tsx       # Genre browser and book listing by genre
│   ├── BooksPage.tsx        # Advanced book search with filters
│   ├── BookDetailsPage.tsx  # Full book details with reviews
│   ├── CartPage.tsx         # Shopping cart and checkout
│   ├── DashboardPage.tsx    # User profile and personalization
│   └── NotFoundPage.tsx     # 404 page
├── store/                   # State management (Zustand)
│   └── index.ts            # Cart and user store
├── data/                    # Mock data
│   └── books.ts            # Books, genres, and helper functions
├── types/                   # TypeScript type definitions
│   └── index.ts            # All interfaces and types
├── App.tsx                 # Main app with routing
├── main.tsx                # Entry point
└── index.css               # Global styles and theme
```

## 🎨 Design & Theme

### Color Palette
- **Primary**: Amber brown (#78350f, #92400e)
- **Secondary**: Beige/Cream (#fef9f3, #fef3c7)
- **Accents**: Warm orange/gold tones
- **Text**: Dark gray for excellent readability

### Typography
- **Headings**: Lora serif font (bookish, elegant feel)
- **Body**: Inter sans-serif (clean, modern)
- **Font Sizes**: Responsive scaling for all devices

### Design Features
- Warm, cozy bookstore aesthetic
- Smooth hover effects and transitions
- Paper texture background inspiration
- Book emoji illustrations throughout
- Responsive grid layouts
- Accessibility-first approach

## 🚀 Key Features

### 1. Home Page
- Hero section with compelling CTA
- Featured genre cards (6 categories)
- Best sellers carousel
- Editor's picks section
- Newsletter signup

### 2. Genre Browsing
- Grid view of all 6 genres
- Click to filter books by genre
- Book count per genre
- Back navigation

### 3. Advanced Book Search
- **Filters**:
  - Price range slider ($0-$30)
  - Minimum rating (4, 4.5, 5 stars)
  - Author selection
  - Format (Paperback, Hardcover, eBook)
- **Search**: Real-time search by title or author
- **Results**: Live updating grid

### 4. Book Details Page
- Large book cover with gradient background
- Complete book information
- ISBN, publication year, page count
- Full description and author bio
- Customer reviews with ratings
- Related books in same genre
- Add to Cart (with format selection)
- Add to Wishlist
- Share functionality

### 5. Shopping Cart
- **Cart Management**:
  - Add/remove items
  - Update quantities
  - Real-time price calculation
  - Session persistence (localStorage)
- **Checkout Process**:
  - Step 1: Review cart
  - Step 2: Shipping & payment info
  - Step 3: Order confirmation
- **Pricing**:
  - Subtotal calculation
  - Tax (8%)
  - Free shipping on orders over $50
  - Final total

### 6. User Dashboard (Personalization Hub)
- **Profile Tab**: User information
- **Preferences Tab**: 
  - Select favorite genres
  - Choose favorite authors
  - Set preferred format
  - View personalized recommendations
- **Wishlist Tab**: Saved books
- **Orders Tab**: Order history and status

## 📊 Data Model

### Book
```typescript
{
  id: string;
  title: string;
  author: string;
  price: number;
  rating: number;
  reviews: Review[];
  genre: string;
  format: BookFormat[];
  coverImage: string;
  description: string;
  authorBio: string;
  isbn: string;
  publishedYear: number;
  pageCount: number;
  featured?: boolean;
  bestseller?: boolean;
}
```

### User
```typescript
{
  id: string;
  name: string;
  email: string;
  preferences: UserPreferences;
  orderHistory: Order[];
  wishlist: string[];
}
```

### Cart Item
```typescript
{
  bookId: string;
  book: Book;
  quantity: number;
  format: BookFormat;
}
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.x",
  "zustand": "^4.x",
  "lucide-react": "^0.344.0",
  "tailwindcss": "^3.4.1"
}
```

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
cd dxp

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

```bash
# Development
npm run dev        # Start Vite dev server

# Building
npm run build      # Build for production
npm run preview    # Preview production build

# Quality
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking
```

## 💾 Data Persistence

The application uses localStorage to persist:
- **Cart**: Session-based (cleared on checkout)
- **User Profile**: Preferences and wishlist
- **Order History**: All completed orders

Data is automatically synced to localStorage and restored on page reload.

## 🎯 DXP Features Demonstrated

### 1. Content Management
- Book catalog with rich metadata
- Genre organization
- Author and format filtering
- Featured content highlighting

### 2. E-Commerce
- Product browsing and search
- Shopping cart management
- Multi-step checkout process
- Order history tracking
- Pricing with taxes and shipping

### 3. Personalization
- User preference storage
- Recommended for You section
- Genre-based recommendations
- Wishlist/saved items
- Personalized order tracking

## 📱 Responsive Design

Optimized for all devices:
- **Mobile** (320px+): Single column, compact UI
- **Tablet** (768px+): Two column layouts
- **Desktop** (1024px+): Full three+ column layouts

Mobile menu with hamburger navigation on small screens.

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus indicators
- Alt text for icons

## 🎓 Learning Resources

This project demonstrates:
- React best practices with hooks
- TypeScript for type safety
- Component composition
- State management patterns
- Responsive design techniques
- E-commerce flow implementation
- Personalization logic

## 📝 Sample Data

The project includes 15+ sample books across 6 genres:
- **Fiction**: 4 books
- **Non-Fiction**: 2 books
- **Mystery**: 2 books
- **Romance**: 2 books
- **Science Fiction**: 3 books
- **Self-Help**: 2 books

Each book includes:
- Cover icon
- Complete metadata
- 2+ customer reviews
- Multiple format options
- Pricing information

## 🔮 Future Enhancements

Potential improvements:
- Backend API integration
- User authentication
- Payment gateway integration
- Advanced analytics
- Email notifications
- Book reviews and ratings
- Wishlist sharing
- Reading lists
- Author profiles
- ISBN lookup
