"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FeaturedCategory } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";

interface MasonryCategoriesProps {
  categories: FeaturedCategory[];
}

export function MasonryCategories({ categories }: MasonryCategoriesProps) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="py-24 bg-white border-b border-accent-subtle">
      <div className="max-w-[1800px] mx-auto px-4">
        {/* Production-Style Header with Divider Lines */}
        <div className="w-full flex items-center justify-center mb-10 relative">
          {/* Stylish Fading Divider Line */}
          <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-black/20 to-transparent top-1/2 -translate-y-1/2" />
          
          {/* Centered Text with background to break the line */}
          <div className="relative z-10 bg-white px-6">
            <h2 className="text-xs md:text-sm font-sans font-bold tracking-[0.4em] text-black uppercase">
              Top Categories
            </h2>
          </div>
        </div>


        {/* 4-Column Retail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
          {categories.slice(0, 8).map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.05 }}
              className="relative group aspect-[3/2] md:aspect-[16/10] overflow-hidden bg-zinc-100"
            >
              <Link
                href={`/category/${category.slug}`}
                className="block w-full h-full relative"
              >
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-zinc-200" />
                )}

                {/* Subtle Gradient for legibility */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent opacity-60" />

                {/* Bottom-Center Text */}
                <div className="absolute inset-x-0 bottom-6 flex justify-center">
                  <span className="text-white text-sm md:text-base font-medium tracking-wide">
                    {category.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
