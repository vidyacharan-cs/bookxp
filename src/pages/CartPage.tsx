import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart, useUser } from '../store';
import { Trash2, ArrowLeft } from 'lucide-react';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const cart = useCart();
  const user = useUser();
  const [checkoutStep, setCheckoutStep] = React.useState<'cart' | 'checkout' | 'success'>('cart');
  const [formData, setFormData] = React.useState({
    firstName: user.user.name.split(' ')[0],
    lastName: user.user.name.split(' ').slice(1).join(' '),
    email: user.user.email,
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '4242 4242 4242 4242',
    expiryDate: '12/25',
    cvv: '123',
  });

  const total = cart.getTotal();
  const tax = parseFloat((total * 0.08).toFixed(2));
  const shipping = total > 50 ? 0 : 9.99;
  const finalTotal = parseFloat((total + tax + shipping).toFixed(2));

  const handleQuantityChange = (bookId: string, format: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      cart.removeItem(bookId, format);
    } else {
      cart.updateQuantity(bookId, format, newQuantity);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      user.addOrder(cart.items, finalTotal);
      cart.clearCart();
      setCheckoutStep('success');
    }, 1500);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (checkoutStep === 'success') {
    return (
      <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="text-8xl mb-8">✅</div>
            <h1 className="font-serif text-5xl font-bold text-amber-900 mb-4">Order Confirmed!</h1>
            <p className="text-xl text-gray-700 mb-8">
              Thank you for your purchase. Your order has been successfully placed.
            </p>

            <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-left">
                  <p className="text-sm text-gray-600 mb-1">Order Number</p>
                  <p className="text-2xl font-bold text-amber-900">
                    #{Math.floor(Math.random() * 1000000)}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600 mb-1">Order Total</p>
                  <p className="text-2xl font-bold text-amber-900">${finalTotal.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-8">
              A confirmation email has been sent to {user.user.email}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-8 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors"
              >
                View Order History
              </button>
              <button
                onClick={() => navigate('/books')}
                className="px-8 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg border border-amber-300 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-800 hover:text-amber-900 font-semibold mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Continue Shopping
        </button>

        {/* Progress */}
        <div className="flex justify-between mb-12">
          <div
            className={`flex-1 text-center pb-4 border-b-4 ${
              checkoutStep === 'cart' ? 'border-amber-800 text-amber-900' : 'border-gray-300 text-gray-600'
            }`}
          >
            <p className="font-bold text-lg">1. Shopping Cart</p>
          </div>
          <div
            className={`flex-1 text-center pb-4 border-b-4 ${
              checkoutStep === 'checkout' ? 'border-amber-800 text-amber-900' : 'border-gray-300 text-gray-600'
            }`}
          >
            <p className="font-bold text-lg">2. Checkout</p>
          </div>
        </div>

        {checkoutStep === 'cart' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <h1 className="font-serif text-4xl font-bold text-amber-900 mb-8">Shopping Cart</h1>

              {cart.items.length > 0 ? (
                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={`${item.bookId}-${item.format}`} className="bg-white p-6 rounded-lg shadow-md border border-amber-100 flex gap-6">
                      {/* Book Cover */}
                      <div className="w-24 h-32 bg-gradient-to-br from-amber-50 to-orange-100 rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <img
                          src={item.book.coverImage}
                          alt={item.book.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://via.placeholder.com/100x140?text=' + encodeURIComponent(item.book.title.substring(0, 8));
                          }}
                        />
                      </div>

                      {/* Book Info */}
                      <div className="flex-1">
                        <h3 className="font-serif text-xl font-bold text-amber-900 mb-1">
                          {item.book.title}
                        </h3>
                        <p className="text-gray-600 mb-2">{item.book.author}</p>
                        <p className="text-sm text-gray-500 mb-4">
                          Format: <span className="font-semibold">{item.format}</span>
                        </p>
                        <p className="text-2xl font-bold text-amber-900">
                          ${(item.book.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity & Remove */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => cart.removeItem(item.bookId, item.format)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 size={24} />
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuantityChange(item.bookId, item.format, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded font-bold"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleQuantityChange(item.bookId, item.format, parseInt(e.target.value) || 1)
                            }
                            className="w-12 text-center px-2 py-1 border border-amber-200 rounded font-semibold"
                          />
                          <button
                            onClick={() => handleQuantityChange(item.bookId, item.format, item.quantity + 1)}
                            className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-16 rounded-lg shadow-md border border-amber-100 text-center">
                  <p className="text-2xl text-gray-600 mb-6">Your cart is empty</p>
                  <button
                    onClick={() => navigate('/books')}
                    className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            {cart.items.length > 0 && (
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow-md border border-amber-100 sticky top-24">
                  <h2 className="font-serif text-2xl font-bold text-amber-900 mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6 pb-6 border-b border-amber-200">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Tax (8%)</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Shipping</span>
                      <span className="font-semibold">
                        {shipping === 0 ? (
                          <span className="text-green-600 font-bold">FREE</span>
                        ) : (
                          `$${shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    {shipping === 0 && (
                      <p className="text-xs text-green-600 font-semibold">Free shipping on orders over $50!</p>
                    )}
                  </div>

                  <div className="flex justify-between text-2xl font-bold text-amber-900 mb-6">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors mb-3"
                  >
                    Proceed to Checkout
                  </button>

                  <button
                    onClick={() => navigate('/books')}
                    className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Checkout Form
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100">
                <h2 className="font-serif text-2xl font-bold text-amber-900 mb-6">Shipping Information</h2>

                <form onSubmit={handleCheckout} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleFormChange}
                      placeholder="First Name"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleFormChange}
                      placeholder="Last Name"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="Email"
                    required
                    className="w-full px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                  />

                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    placeholder="Street Address"
                    required
                    className="w-full px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                  />

                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleFormChange}
                      placeholder="City"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleFormChange}
                      placeholder="State"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleFormChange}
                      placeholder="ZIP Code"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <h2 className="font-serif text-2xl font-bold text-amber-900 mt-8 pt-8 border-t border-amber-200">
                    Payment Information
                  </h2>

                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleFormChange}
                    placeholder="Card Number"
                    required
                    className="w-full px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleFormChange}
                      placeholder="MM/YY"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleFormChange}
                      placeholder="CVV"
                      required
                      className="px-4 py-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <p className="text-sm text-gray-600 bg-blue-50 p-4 rounded border border-blue-200">
                    ℹ️ This is a demo checkout. Use card number 4242 4242 4242 4242 for testing.
                  </p>

                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors"
                    >
                      Complete Purchase
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-amber-100 sticky top-24">
                <h2 className="font-serif text-2xl font-bold text-amber-900 mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-amber-200 max-h-64 overflow-y-auto">
                  {cart.items.map((item) => (
                    <div key={`${item.bookId}-${item.format}`} className="flex justify-between text-sm">
                      <span className="text-gray-700 line-clamp-2">{item.book.title}</span>
                      <span className="font-semibold">
                        {item.quantity}x ${(item.book.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 pb-6 border-b border-amber-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                </div>

                <div className="flex justify-between text-2xl font-bold text-amber-900">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
