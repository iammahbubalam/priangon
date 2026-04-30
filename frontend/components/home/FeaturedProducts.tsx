"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-32 bg-white border-t border-accent-subtle">
      <div className="max-w-[1600px] mx-auto px-6">
        {/* Production-Style Header with Divider Lines */}
        <div className="w-full flex items-center justify-center mb-10 relative">
          {/* Stylish Fading Divider Line */}
          <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-black/20 to-transparent top-1/2 -translate-y-1/2" />
          
          {/* Centered Text with background to break the line */}
          <div className="relative z-10 bg-white px-6">
            <h2 className="text-xs md:text-sm font-sans font-bold tracking-[0.4em] text-black uppercase">
              Featured Products
            </h2>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              priority={idx < 4} // Optimize LCP for first row
            />
          ))}
        </div>

        {/* View All Footer */}
        <div className="text-center mt-20">
          <Link
            href="/shop"
            className="inline-block border-b border-primary pb-1 text-xs uppercase tracking-[0.2em] hover:text-primary hover:border-primary transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
