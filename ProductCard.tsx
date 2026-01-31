import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-beige/30 hover:border-olive/30 transition-all duration-300 hover:shadow-lg hover:shadow-olive/5"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-dark">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.bestseller && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-olive text-cream text-xs font-medium rounded-full">
            Bestseller
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-spice text-white text-xs font-medium rounded-full">
            {discount}% OFF
          </div>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 w-10 h-10 bg-olive text-cream rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-olive-dark"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-spice text-spice" />
          ))}
          <span className="text-xs text-brown-light ml-1">(4.8)</span>
        </div>
        
        <h3 className="font-serif text-lg font-semibold text-charcoal mb-1 line-clamp-1 group-hover:text-olive transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-brown-light mb-3 line-clamp-2">
          {product.shortDescription}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-semibold text-charcoal">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-brown-light line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <span className="text-xs text-brown bg-beige-light px-2 py-1 rounded-full">
            {product.weight}
          </span>
        </div>
      </div>
    </Link>
  );
};
