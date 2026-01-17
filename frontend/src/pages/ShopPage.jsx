import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';

export default function ShopPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-foreground mb-4">
              Our Collection
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover handcrafted soft toys that bring comfort and joy to every moment
            </p>
          </div>
          <ProductGrid />
        </div>
      </div>
      <Footer />
    </div>
  );
}
