"use client"
import React from 'react'
import Image from "next/image";
import Link from "next/link";
const categories = [
    {
      id: 1,
      name: "Fresh Produce",
      image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=1000",
    },
    {
      id: 2,
      name: "Dairy & Eggs",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1000",
    },
    {
      id: 3,
      name: "Meat & Seafood",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1000",
    },
    {
      id: 4,
      name: "Bakery",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000",
    },
  ];

const Categories = () => {
  return (
    <div>
             <section className="py-16 px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link href={`/categories/${category.id}`} key={category.id}>
              <div className="relative h-64 rounded-lg overflow-hidden group">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-semibold">{category.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Categories