"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import clsx from "clsx";
import { WishlistButton } from "@/components/common/WishlistButton";
import { motion } from "framer-motion";

import { analytics } from "@/lib/gtm";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  index: number;
  priority?: boolean;
  listName?: string;
  listId?: string;
}

export function ProductCard({ product, index, priority = false, listName, listId }: ProductCardProps) {
  const { addToCart, toggleCart } = useCart();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);

  // Discount
  const hasDiscount =
    product.salePrice && product.salePrice < product.basePrice;
  const discountPercentage =
    hasDiscount && product.basePrice
      ? Math.round(
        ((product.basePrice - product.salePrice!) / product.basePrice) * 100,
      )
      : 0; // End Discount Logic

  const handleSelect = () => {
    analytics.selectItem({
      item_id: product.id,
      item_name: product.name,
      price: product.salePrice || product.basePrice,
      item_category: product.categories?.[0]?.name,
      index: index + 1,
      item_list_id: listId,
      item_list_name: listName,
    }, listId, listName);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdding) return;

    setIsAdding(true);

    // If the product has variants, automatically select the first one
    // to allow direct adding from the product card as requested.
    let selectedVariantId = undefined;
    if (product.variants && product.variants.length > 0) {
      selectedVariantId = product.variants[0].id;
    }

    addToCart(product, selectedVariantId);
    
    // Simulate loading state briefly before opening cart
    setTimeout(() => {
      setIsAdding(false);
      toggleCart();
    }, 400);
  };

  const isOutOfStock =
    product.stock <= 0 || product.stockStatus === "out_of_stock";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block w-full"
    >
      {/* Image Container - Taller Aspect Ratio [3/4] for Fashion */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-100">
        <Link href={`/product/${product.slug}`} className="relative block h-full w-full" onClick={handleSelect}>
          <Image
            src={product.images?.[0] || "/placeholder.jpg"}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={clsx(
              "object-cover transition-transform duration-1000 ease-out group-hover:scale-110",
              isOutOfStock && "opacity-60 grayscale",
            )}
          />
          {/* Hover Image Reveal */}
          {!isOutOfStock && product.images?.[1] && (
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 h-full w-full hidden md:block"
            >
              <Image
                src={product.images[1]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          )}
        </Link>

        {/* Badges - Minimalist */}
        <div className="absolute top-0 left-0 p-3 flex flex-col gap-2 pointer-events-none z-10">
          {isOutOfStock ? (
            <span className="bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
              Sold Out
            </span>
          ) : (
            <>
              {discountPercentage > 0 && (
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                  -{discountPercentage}%
                </span>
              )}
              {product.isNew && (
                <span className="bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                  New
                </span>
              )}
            </>
          )}
        </div>

        {/* Buttons Removed as per new UX - User must go to details page */}
        {/* Wishlist Button */}
        <WishlistButton
          product={product}
          className="absolute top-3 right-3 z-20 bg-white/80 hover:bg-white backdrop-blur-sm shadow-sm"
        />

        {/* Add to Cart Hover Button (Persistent on Mobile) */}
        {!isOutOfStock && (
          <button
            onClick={handleAddToCart}
            className="absolute bottom-0 left-0 w-full bg-black md:bg-[#282a24] text-white py-2 md:py-3.5 text-center text-[12px] md:text-[13px] font-bold md:uppercase translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-20 shadow-lg md:hover:bg-black"
          >
            {isAdding ? "Adding..." : "Add to cart"}
          </button>
        )}
      </div>

      {/* Product Info - Clean & Centered */}
      <div className="pt-4 text-center px-2">
        {/* Title */}
        <Link href={`/product/${product.slug}`} onClick={handleSelect}>
          <h3 className="text-xs font-sans text-black hover:text-[#D4AF37] transition-colors line-clamp-3 mb-2 leading-relaxed">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center justify-center gap-2 text-xs">
          {hasDiscount ? (
            <>
              <span className="text-primary/50 line-through font-light">
                Tk {product.basePrice.toLocaleString()}
              </span>
              <span className="text-black font-bold">
                Tk {product.salePrice?.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="text-black font-bold">
              Tk {product.basePrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
