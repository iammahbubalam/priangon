"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  User,
  Shield,
  Heart,
  LogOut,
  Home,
  ShoppingCart,
  MessageCircle,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FullPageMenu } from "./FullPageMenu";
import { UserMenu } from "./UserMenu";
import { CategoryNode, SiteConfig } from "@/lib/data";
import { SearchOverlay } from "./SearchOverlay";
import { useIntro } from "@/context/IntroContext";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import clsx from "clsx";
import { Collection } from "@/types";

interface NavbarProps {
  categories: CategoryNode[];
  collections: Collection[];
  siteConfig: SiteConfig;
}

export function Navbar({ categories, collections, siteConfig }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { items, toggleCart } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const { isIntroComplete, isLoading } = useIntro();
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "sticky top-0 z-50 w-full print:hidden transition-all duration-300 ease-out border-b",
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-white py-3 md:py-4",
          isAdmin && "border-accent-subtle bg-canvas"
        )}
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 md:px-6 lg:px-16">
          
          {/* Mobile Layout */}
          <div className="flex md:hidden items-center justify-between w-full h-10">
            {/* Hamburger (Left) */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-1 -ml-1 text-black"
              aria-label="Open Menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>

            {/* Logo (Center) */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex justify-center cursor-pointer group">
              <h1 className="text-[22px] font-sans tracking-tight uppercase flex items-baseline leading-none">
                <span className="font-black text-[#0f172a]">PRIYAN</span>
                <span className="font-semibold text-blue-500">GON</span>
              </h1>
            </Link>

            {/* Icons (Right) */}
            <div className="flex items-center gap-4">
              <button onClick={() => setIsSearchOpen(true)} className="text-black">
                <Search size={22} strokeWidth={1.5} />
              </button>
              <Link href="/wishlist" className="text-black relative">
                <Heart size={22} strokeWidth={1.5} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] flex items-center justify-center rounded-full font-bold">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex items-center justify-between gap-12 w-full">
            {/* 1. Logo - Far Left */}
            <div className="flex-none">
              <Link href="/" className="flex justify-start cursor-pointer group">
                <h1 className="text-[32px] font-sans tracking-tight uppercase flex items-baseline leading-none">
                  <span className="font-black text-[#0f172a]">PRIYAN</span>
                  <span className="font-semibold text-blue-500">GON</span>
                </h1>
              </Link>
            </div>

            {/* 2. Main Menu */}
            <nav className="hidden xl:flex items-center gap-8">
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="text-[11px] font-bold tracking-[0.2em] text-primary hover:text-blue-600 transition-colors uppercase whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>

            {/* 3. Search Bar */}
            <div className="flex-1 max-w-lg">
              <div className="relative group w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-primary/40" />
                </div>
                <input
                  type="text"
                  placeholder="SEARCH FOR ITEMS..."
                  className="w-full h-11 p-3 pl-11 pr-4 bg-zinc-100 border border-transparent focus:border-black focus:bg-white rounded-md text-[11px] font-bold tracking-widest placeholder:text-primary/30 transition-all duration-300 outline-none uppercase"
                />
              </div>
            </div>

            {/* 4. Action Icons */}
            <div className="flex-none flex items-center justify-end gap-8">
              <Link href="/stores" className="flex flex-col items-center gap-1 group">
                <div className="text-primary group-hover:-translate-y-1 transition-transform">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <span className="text-[8px] font-bold text-primary tracking-[0.1em] uppercase">Stores</span>
              </Link>

              {/* Profile / User Menu */}
              <div className="flex flex-col items-center gap-1">
                 <div className="hover:-translate-y-1 transition-transform">
                   <UserMenu />
                 </div>
                 <span className="text-[8px] font-bold text-primary tracking-[0.1em] uppercase pointer-events-none">Profile</span>
              </div>

              {user?.isAdmin && (
                <Link href="/admin" className="flex flex-col items-center gap-1 group">
                   <Shield className="w-[18px] h-[18px] text-primary group-hover:-translate-y-1 transition-transform" />
                   <span className="text-[8px] font-bold text-primary tracking-[0.1em] uppercase">Admin</span>
                </Link>
              )}

              <Link href="/wishlist" className="flex flex-col items-center gap-1 group relative">
                 <Heart className="w-[18px] h-[18px] text-primary group-hover:-translate-y-1 transition-transform" />
                 <span className="text-[8px] font-bold text-primary tracking-[0.1em] uppercase">Wishlist</span>
                 {wishlistItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[9px] flex items-center justify-center rounded-full font-bold">
                      {wishlistItems.length}
                    </span>
                 )}
              </Link>

              <button onClick={toggleCart} className="flex flex-col items-center gap-1 group relative">
                 <ShoppingBag className="w-[18px] h-[18px] text-primary group-hover:-translate-y-1 transition-transform" />
                 <span className="text-[8px] font-bold text-primary tracking-[0.1em] uppercase">Cart</span>
                 {items.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-accent text-primary text-[9px] flex items-center justify-center rounded-full font-bold">
                      {items.length}
                    </span>
                 )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full Page Interactive Menu */}
      <FullPageMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        categories={categories}
        collections={collections}
        onSearchOpen={() => setIsSearchOpen(true)}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Sticky Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 pb-safe">
        <div className="flex justify-around items-center h-[60px] px-2">
          <Link href="/" className="flex flex-col items-center justify-center gap-1 w-16 text-black">
            <Home size={22} strokeWidth={1.5} />
            <span className="text-[10px] font-sans">Home</span>
          </Link>
          
          <button onClick={toggleCart} className="flex flex-col items-center justify-center gap-1 w-16 text-black relative">
            <ShoppingCart size={22} strokeWidth={1.5} />
            <span className="text-[10px] font-sans">Cart</span>
            {items.length > 0 && (
              <span className="absolute top-0 right-3 w-3.5 h-3.5 bg-accent text-primary text-[8px] flex items-center justify-center rounded-full font-bold">
                {items.length}
              </span>
            )}
          </button>

          <button onClick={() => setIsSearchOpen(true)} className="flex flex-col items-center justify-center gap-1 w-16 text-black">
            <MessageCircle size={22} strokeWidth={1.5} className="transform -scale-x-100" />
            <span className="text-[10px] font-sans">Search</span>
          </button>

          <Link href="/profile" className="flex flex-col items-center justify-center gap-1 w-16 text-black">
            <User size={22} strokeWidth={1.5} />
            <span className="text-[10px] font-sans">Profile</span>
          </Link>
        </div>
      </div>
    </>
  );
}
