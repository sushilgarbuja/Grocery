'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import postData from '@/PostData';
import { Button } from '@/components/ui/button'; // shadcn Button

const FeaturedProduct = () => {
  const [visibleCount, setVisibleCount] = useState(3);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const visibleProducts = postData.slice(0, visibleCount);

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-r bg-gray-100 dark:from-gray-800 dark:to-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800 dark:text-gray-100">
        Featured Products
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {visibleProducts.map((product) => (
          <Link href={`/products/${product.slug}`} key={product.id}>
            <div className="group relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

              <div className="relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg transform hover:-translate-y-1 hover:scale-105 transition-transform duration-500 z-10">
                <div className="relative h-60">
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    {product.title}
                  </h3>
                  {/* <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">
                    {product.description}
                  </p> */}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Load More with ShadCN Button */}
      {visibleCount < postData.length && (
        <div className="text-center mt-10">
          <Button onClick={handleLoadMore} variant="default">
            Load More
          </Button>
        </div>
      )}
    </section>
  );
};

export default FeaturedProduct;
