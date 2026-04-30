import { HeroCinematic } from "@/components/home/HeroCinematic";

export const revalidate = 3600; // 1 hour

import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { MasonryCategories } from "@/components/home/MasonryCategories";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";

import {
  getFeaturedProducts,
  getFeaturedCategories,
  getHeroSlides,
  getCollections,
} from "@/lib/data";

export default async function Home() {
  console.log("Rendering Home Page (Server)");

  // Parallel Data Fetching
  const [slides, products, categories, collections] = await Promise.all([
    getHeroSlides(),
    getFeaturedProducts(),
    getFeaturedCategories(),
    getCollections(),
  ]);

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* SECTION 1: Hero Slider (includes announcement ticker) */}
      <HeroCinematic slides={slides} />

      {/* SECTION 2: Top Categories */}
      <MasonryCategories categories={categories} />

      {/* SECTION 3: New Arrivals */}
      <FeaturedProducts title="New Arrivals" products={products} />

      {/* SECTION 4: Featured Collections */}
      <FeaturedCollections collections={collections} />

      {/* SECTION 5: Top Picks (Reusing FeaturedProducts) */}
      {/* Reversing the array slightly just to give it a different look until a dedicated backend endpoint is made */}
      <FeaturedProducts title="Top Picks" products={[...products].reverse()} />
    </div>
  );
}
