import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-olive rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-cream" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-cream">Sattvic Essence</h3>
            </div>
            <p className="text-beige text-sm leading-relaxed">
              Bringing you the purest, traditionally processed spices and wellness products. 
              Committed to quality, authenticity, and your well-being.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-beige hover:text-cream transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-beige hover:text-cream transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-beige hover:text-cream transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/shop" className="text-beige hover:text-cream text-sm transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-beige hover:text-cream text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/quality" className="text-beige hover:text-cream text-sm transition-colors">
                  Quality & Purity
                </Link>
              </li>
              <li>
                <Link to="/why-choose-us" className="text-beige hover:text-cream text-sm transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-beige hover:text-cream text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Policies</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy-policy" className="text-beige hover:text-cream text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-beige hover:text-cream text-sm transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-beige hover:text-cream text-sm transition-colors">
                  Refund & Cancellation
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-beige hover:text-cream text-sm transition-colors">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-olive flex-shrink-0 mt-0.5" />
                <span className="text-beige text-sm">
                  123 Wellness Street, Organic Market,<br />
                  Mumbai, Maharashtra - 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-olive flex-shrink-0" />
                <a href="tel:+919876543210" className="text-beige hover:text-cream text-sm transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-olive flex-shrink-0" />
                <a href="mailto:hello@sattvic.com" className="text-beige hover:text-cream text-sm transition-colors">
                  hello@sattvic.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-charcoal-light">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-beige text-sm">
              © {new Date().getFullYear()} Sattvic Essence. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-beige text-sm">We accept:</span>
              <div className="flex gap-2">
                <div className="px-2 py-1 bg-charcoal-light rounded text-xs text-cream">UPI</div>
                <div className="px-2 py-1 bg-charcoal-light rounded text-xs text-cream">Cards</div>
                <div className="px-2 py-1 bg-charcoal-light rounded text-xs text-cream">Net Banking</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
