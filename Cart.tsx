import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
  const { state, updateQuantity, removeItem } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-beige-light rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-brown-light" />
          </div>
          <h1 className="font-serif text-3xl text-charcoal mb-4">Your Cart is Empty</h1>
          <p className="text-brown mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
          >
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl p-6 border border-beige/30 flex gap-6"
              >
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-serif text-xl font-semibold text-charcoal hover:text-olive transition-colors line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-brown-light mt-1">{item.product.weight}</p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-4">
                    <div className="flex items-center border border-beige rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 text-charcoal hover:bg-beige-light transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-medium text-charcoal">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 text-charcoal hover:bg-beige-light transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-xl font-semibold text-charcoal">
                        ₹{item.product.price * item.quantity}
                      </span>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-brown-light hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-beige/30 sticky top-24">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-brown">
                  <span>Subtotal ({state.items.length} items)</span>
                  <span>₹{state.total}</span>
                </div>
                <div className="flex justify-between text-brown">
                  <span>Shipping</span>
                  <span className="text-olive">Free</span>
                </div>
                <div className="border-t border-beige pt-4">
                  <div className="flex justify-between text-xl font-semibold text-charcoal">
                    <span>Total</span>
                    <span>₹{state.total}</span>
                  </div>
                  <p className="text-sm text-brown-light mt-1">Inclusive of all taxes</p>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 mt-6 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/shop"
                className="block text-center mt-4 text-olive hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
