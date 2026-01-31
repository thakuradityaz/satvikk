import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Smartphone, Building, Lock, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Checkout: React.FC = () => {
  const { state, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create order
    const order = addOrder({
      userId: user?.id || 'guest',
      items: state.items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image,
      })),
      total: state.total,
      status: 'pending',
      paymentStatus: 'paid',
      paymentMethod: paymentMethod.toUpperCase(),
      shippingAddress: {
        name: formData.name,
        phone: formData.phone,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
    });

    clearCart();
    navigate(`/order-success/${order.id}`);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-charcoal mb-4">Your Cart is Empty</h1>
          <Link to="/shop" className="text-olive hover:underline">
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-brown hover:text-olive transition-colors mb-8"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Cart
        </Link>

        <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Shipping & Payment */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Address */}
              <div className="bg-white rounded-2xl p-6 border border-beige/30">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
                  Shipping Address
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">PIN Code</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-charcoal mb-2">Street Address</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 border border-beige/30">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
                  Payment Method
                </h2>

                <div className="space-y-4">
                  <label
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${
                      paymentMethod === 'upi' ? 'border-olive bg-olive/5' : 'border-beige'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-olive accent-olive"
                    />
                    <Smartphone className="w-6 h-6 text-olive" />
                    <div>
                      <p className="font-medium text-charcoal">UPI</p>
                      <p className="text-sm text-brown-light">Pay using any UPI app</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${
                      paymentMethod === 'card' ? 'border-olive bg-olive/5' : 'border-beige'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-olive accent-olive"
                    />
                    <CreditCard className="w-6 h-6 text-olive" />
                    <div>
                      <p className="font-medium text-charcoal">Credit / Debit Card</p>
                      <p className="text-sm text-brown-light">Visa, Mastercard, RuPay</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${
                      paymentMethod === 'netbanking' ? 'border-olive bg-olive/5' : 'border-beige'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-olive accent-olive"
                    />
                    <Building className="w-6 h-6 text-olive" />
                    <div>
                      <p className="font-medium text-charcoal">Net Banking</p>
                      <p className="text-sm text-brown-light">All major banks supported</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-beige/30 sticky top-24">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {state.items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-charcoal line-clamp-1">{item.product.name}</p>
                        <p className="text-sm text-brown-light">Qty: {item.quantity}</p>
                        <p className="text-sm font-medium text-charcoal">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-beige pt-4 space-y-3">
                  <div className="flex justify-between text-brown">
                    <span>Subtotal</span>
                    <span>₹{state.total}</span>
                  </div>
                  <div className="flex justify-between text-brown">
                    <span>Shipping</span>
                    <span className="text-olive">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-semibold text-charcoal pt-3 border-t border-beige">
                    <span>Total</span>
                    <span>₹{state.total}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 mt-6 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Pay ₹{state.total}
                    </>
                  )}
                </button>

                <p className="text-xs text-brown-light text-center mt-4 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" />
                  Secure payment powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
