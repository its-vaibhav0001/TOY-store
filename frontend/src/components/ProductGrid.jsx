import React from 'react';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/data/products';

export const ProductGrid = () => {
  const products = getProducts();

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
};

export default ProductGrid;
