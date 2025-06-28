"use client"
import React from 'react'
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div>
         <section className="relative h-[600px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000"
          alt="Fresh groceries"
          fill
          className="object-cover brightness-50"
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4">Fresh Groceries Delivered</h1>
          <p className="text-xl mb-8">Shop from our wide selection of fresh, quality products</p>
          <Link href="/products">
            <Button size="lg" className="bg-primary">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Start Shopping
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HeroSection