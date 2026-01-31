import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export const OrderSuccess: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center py-12">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="w-24 h-24 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="w-14 h-14 text-olive" />
        </div>

        <h1 className="font-serif text-4xl font-bold text-charcoal mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-brown mb-2">
          Thank you for your order. We've received your payment and will begin processing your order shortly.
        </p>

        <div className="bg-white rounded-2xl p-6 border border-beige/30 my-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Package className="w-6 h-6 text-olive" />
            <span className="font-serif text-xl font-semibold text-charcoal">Order #{orderId}</span>
          </div>
          <p className="text-brown-light text-sm">
            A confirmation email has been sent to your email address with order details and tracking information.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to="/account"
            className="inline-flex items-center justify-center gap-2 w-full px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
          >
            View Order Status
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 w-full px-8 py-4 border-2 border-olive text-olive font-medium rounded-xl hover:bg-olive/5 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="mt-12 p-6 bg-beige-light rounded-2xl">
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Need Help?</h3>
          <p className="text-brown text-sm mb-4">
            If you have any questions about your order, feel free to contact our support team.
          </p>
          <Link to="/contact" className="text-olive font-medium hover:underline">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};
