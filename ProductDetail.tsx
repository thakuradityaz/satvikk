import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Minus, Plus, Star, Leaf, Shield, Award, Truck, ChevronLeft } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-charcoal mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-olive hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const trustBadges = [
    { icon: Leaf, label: '100% Natural' },
    { icon: Shield, label: 'Quality Tested' },
    { icon: Award, label: 'Premium Grade' },
    { icon: Truck, label: 'Fast Delivery' },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-brown hover:text-olive transition-colors mb-8"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-beige/30">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-olive' : 'border-beige/30'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            {product.bestseller && (
              <span className="inline-block px-4 py-1 bg-olive text-cream text-sm font-medium rounded-full">
                Bestseller
              </span>
            )}

            <h1 className="font-serif text-4xl font-bold text-charcoal">{product.name}</h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-spice text-spice" />
                ))}
              </div>
              <span className="text-brown">(4.8 out of 5)</span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-charcoal">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-brown-light line-through">₹{product.originalPrice}</span>
                  <span className="px-3 py-1 bg-spice/20 text-spice-dark text-sm font-medium rounded-full">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-brown leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-2 text-sm text-brown">
              <span className="font-medium">Net Weight:</span>
              <span className="px-3 py-1 bg-beige-light rounded-full">{product.weight}</span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center border border-beige rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 text-charcoal hover:bg-beige-light transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-6 py-4 font-medium text-charcoal min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 text-charcoal hover:bg-beige-light transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-beige">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 bg-olive/10 rounded-full flex items-center justify-center mb-2">
                    <badge.icon className="w-5 h-5 text-olive" />
                  </div>
                  <span className="text-xs text-brown">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-beige/30">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {product.ingredients && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Ingredients</h3>
                <p className="text-brown">{product.ingredients}</p>
              </div>
            )}

            {product.benefits && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-brown">
                      <div className="w-1.5 h-1.5 bg-olive rounded-full" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.storage && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Storage</h3>
                <p className="text-brown">{product.storage}</p>
              </div>
            )}

            {product.usage && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">How to Use</h3>
                <p className="text-brown">{product.usage}</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-8">You May Also Like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
