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
        {/* Strict Mobile Match Header */}
        <div className="flex items-center justify-center w-full mb-8">
          <div className="h-[1.5px] bg-gradient-to-l from-black/80 to-transparent w-16 md:w-32"></div>
          <h2 className="px-4 text-[13px] md:text-sm font-sans font-medium tracking-[0.4em] text-black uppercase whitespace-nowrap">
            Top Categories
          </h2>
          <div className="h-[1.5px] bg-gradient-to-r from-black/80 to-transparent w-16 md:w-32"></div>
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
