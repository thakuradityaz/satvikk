import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Award, Truck, CheckCircle } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export const Home: React.FC = () => {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);

  const trustBadges = [
    { icon: Leaf, title: '100% Natural', description: 'No artificial additives' },
    { icon: Shield, title: 'Quality Tested', description: 'Lab certified purity' },
    { icon: Award, title: 'Premium Grade', description: 'Handpicked ingredients' },
    { icon: Truck, title: 'Pan India Delivery', description: 'Fast & secure shipping' },
  ];

  const qualityPoints = [
    'Sourced directly from organic farms',
    'Traditional stone-grinding methods',
    'No preservatives or chemicals',
    'Small batch processing for freshness',
    'Rigorous quality checks',
    'Eco-friendly packaging',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream via-cream-dark to-beige-light py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 bg-olive rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-spice rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-olive/10 rounded-full">
                <Leaf className="w-4 h-4 text-olive" />
                <span className="text-sm font-medium text-olive">Pure & Authentic</span>
              </div>
              
              <h1 className="font-serif text-5xl lg:text-7xl font-bold text-charcoal leading-tight">
                Experience the
                <span className="text-olive block">Essence of Purity</span>
              </h1>
              
              <p className="text-lg text-brown leading-relaxed max-w-lg">
                Discover our carefully curated collection of premium sattvic spices and wellness products. 
                Traditionally processed, naturally pure, authentically yours.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-olive text-olive font-medium rounded-xl hover:bg-olive/5 transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80"
                  alt="Premium Spices"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80"
                  alt="Turmeric"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400&q=80"
                  alt="Spice Blend"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover -mt-4"
                />
                <img
                  src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=400&q=80"
                  alt="Black Pepper"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover mt-4"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y border-beige/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-olive/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <badge.icon className="w-7 h-7 text-olive" />
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal">{badge.title}</h3>
                  <p className="text-sm text-brown-light">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800&q=80"
                alt="Sattvic Philosophy"
                className="rounded-3xl shadow-xl w-full h-96 object-cover"
              />
            </div>
            <div className="space-y-6">
              <span className="text-olive font-medium tracking-widest uppercase text-sm">Our Philosophy</span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-charcoal">
                The Sattvic Way of Life
              </h2>
              <p className="text-brown leading-relaxed">
                In ancient Indian wisdom, Sattvic refers to food that is pure, natural, and full of life energy. 
                At Sattvic Essence, we honor this tradition by bringing you spices and wellness products that 
                are sourced from nature, processed with care, and delivered with love.
              </p>
              <p className="text-brown leading-relaxed">
                Every product in our collection is a testament to our commitment to quality, authenticity, 
                and your well-being. We work directly with farmers who share our values, ensuring that what 
                reaches your kitchen is nothing but the purest form of nature's goodness.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-olive font-medium hover:gap-3 transition-all"
              >
                Learn more about us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-olive font-medium tracking-widest uppercase text-sm">Handpicked</span>
            <h2 className="font-serif text-4xl font-bold text-charcoal mt-2">Featured Products</h2>
            <p className="text-brown mt-4 max-w-2xl mx-auto">
              Explore our most loved products, carefully selected for their exceptional quality and authentic taste.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quality & Purity */}
      <section className="py-20 bg-gradient-to-br from-olive-dark to-olive text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-beige-light font-medium tracking-widest uppercase text-sm">Our Promise</span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold">
                Uncompromising Quality & Purity
              </h2>
              <p className="text-beige-light leading-relaxed">
                Every product that bears the Sattvic Essence name goes through rigorous quality checks. 
                We believe that true wellness starts with what you put in your body, which is why we 
                never compromise on quality.
              </p>
              <ul className="space-y-3">
                {qualityPoints.map((point, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-beige flex-shrink-0" />
                    <span className="text-beige-light">{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/quality"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cream text-olive font-medium rounded-xl hover:bg-beige-light transition-colors"
              >
                Learn About Our Process
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=400&q=80"
                alt="Quality Spices"
                className="rounded-2xl w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1599909533681-74f0b543dd44?w=400&q=80"
                alt="Pure Ingredients"
                className="rounded-2xl w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-olive font-medium tracking-widest uppercase text-sm">Customer Favorites</span>
            <h2 className="font-serif text-4xl font-bold text-charcoal mt-2">Bestsellers</h2>
            <p className="text-brown mt-4 max-w-2xl mx-auto">
              Join thousands of happy customers who have made these products a staple in their kitchen.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">
            Stay Connected with Sattvic Essence
          </h2>
          <p className="text-brown mb-8">
            Subscribe to receive updates on new products, recipes, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 border border-beige rounded-xl focus:outline-none focus:border-olive transition-colors"
            />
            <button className="px-8 py-4 bg-olive text-cream font-medium rounded-xl hover:bg-olive-dark transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
