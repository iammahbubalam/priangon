"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FeaturedProductsProps {
  title?: string;
  products: Product[];
}

export function FeaturedProducts({ title = "Featured Products", products }: FeaturedProductsProps) {
  const [currentIndex, setCurrentIndex] = useState(products.length);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(5);

  // Extend array for infinite loop (3 copies)
  const extendedProducts = [...products, ...products, ...products];

  // Handle responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerView(2);
      else if (window.innerWidth < 1024) setItemsPerView(3);
      else if (window.innerWidth < 1280) setItemsPerView(4);
      else setItemsPerView(5);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, [isTransitioning]);

  const prev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, [isTransitioning]);

  // Seamless looping effect
  useEffect(() => {
    if (!isTransitioning) return;

    const timer = setTimeout(() => {
      setIsTransitioning(false);
      // If we've scrolled past the first clone set into the right side
      if (currentIndex >= products.length * 2) {
        setCurrentIndex(currentIndex - products.length);
      }
      // If we've scrolled past the first clone set into the left side
      if (currentIndex <= products.length - 1) {
        setCurrentIndex(currentIndex + products.length);
      }
    }, 500); // Matches the CSS transition duration

    return () => clearTimeout(timer);
  }, [currentIndex, isTransitioning, products.length]);

  if (!products || products.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1800px] mx-auto px-0 md:px-16 relative">
        {/* Simple Centered Header */}
        <div className="w-full flex items-center justify-center mb-8 md:mb-12">
          <h2 className="text-xl md:text-2xl font-sans font-bold text-black capitalize">
            {title}
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full overflow-hidden">
          {/* Track */}
          <div
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              transition: isTransitioning ? "transform 500ms ease-in-out" : "none",
            }}
          >
            {extendedProducts.map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="px-1 md:px-5"
                style={{ flex: `0 0 ${100 / itemsPerView}%` }}
              >
                <ProductCard product={product} index={idx} />
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={prev}
            className="absolute left-0 top-[40%] -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-[#222222] text-white flex items-center justify-center z-10 hover:bg-black transition-colors"
            aria-label="Previous products"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="absolute right-0 top-[40%] -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-[#222222] text-white flex items-center justify-center z-10 hover:bg-black transition-colors"
            aria-label="Next products"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Mobile Dots Indicator */}
        <div className="flex md:hidden items-center justify-center gap-1.5 mt-6">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                Math.abs(currentIndex % 5) === i ? "w-6 bg-[#2a2a22]" : "w-1.5 bg-[#9ca3af]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
