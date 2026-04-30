"use client";

import Image from "next/image";
import Link from "next/link";
import { Collection } from "@/types";

interface FeaturedCollectionsProps {
  collections: Collection[];
}

export function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  if (!collections || collections.length === 0) return null;

  return (
    <section className="bg-white py-12">
      <div className="max-w-[1800px] mx-auto px-4">
        {/* Symmetric Grid (2 columns on both Mobile and PC as requested) */}
        <div className="grid grid-cols-2 gap-2 md:gap-4 w-full">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collection/${collection.slug}`}
              className="group relative block overflow-hidden aspect-[4/3] md:aspect-[16/9]"
            >
              <Image
                src={collection.image || "/placeholder.jpg"}
                alt={collection.title}
                fill
                sizes="50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Bottom Centered Title */}
              <div className="absolute bottom-4 md:bottom-8 left-0 right-0 flex justify-center">
                <span className="text-white font-sans text-xs md:text-sm tracking-wide">
                  {collection.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
