"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { User, Heart, Package, X } from "lucide-react";
import { CategoryNode } from "@/lib/data";
import { Collection } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface FullPageMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories: CategoryNode[];
  collections: Collection[];
  onSearchOpen: () => void;
}

export function FullPageMenu({
  isOpen,
  onClose,
  categories,
}: FullPageMenuProps) {
  const { user, logout } = useAuth();

  // Prevent scrolling on body when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // We are forcing the top level categories based on the screenshot
  const navCategories = categories
    .filter((c) => c.showInNav !== false)
    .sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));

  // Fallback if categories aren't exactly like screenshot, but we'll try to use the dynamic ones
  // In the screenshot it's: MEN, WOMEN, TEENS, KIDS, SPORTS

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[50] bg-black/50"
            onClick={onClose}
          />

          {/* Sidebar Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-[60] w-[85%] max-w-[320px] bg-white flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <span className="font-sans text-lg font-bold text-black">Menu</span>
              <button
                onClick={onClose}
                className="p-1 text-black hover:text-gray-600 transition-colors"
                aria-label="Close menu"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {/* Category Links */}
              <div className="flex flex-col py-2 border-b border-gray-100">
                {navCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                
                {/* Fallback if categories are empty to match screenshot */}
                {navCategories.length === 0 && (
                  <>
                    <Link href="/category/men" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">MEN</Link>
                    <Link href="/category/women" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">WOMEN</Link>
                    <Link href="/category/combo" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">COMBO</Link>
                    <Link href="/category/kids" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">KIDS</Link>
                    <Link href="/category/accessories" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">ACCESSORIES</Link>
                    <Link href="/shop" onClick={onClose} className="px-5 py-3.5 font-sans text-[13px] font-bold text-black tracking-wide uppercase hover:bg-gray-50 transition-colors">SHOP</Link>
                  </>
                )}
              </div>

              {/* User Actions */}
              <div className="flex flex-col py-4 gap-2">
                {!user ? (
                  <>
                    <Link
                      href="/login"
                      onClick={onClose}
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors"
                    >
                      <User size={18} strokeWidth={1.5} />
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onClick={onClose}
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors"
                    >
                      <User size={18} strokeWidth={1.5} />
                      Create Account
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/profile"
                      onClick={onClose}
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors"
                    >
                      <User size={18} strokeWidth={1.5} />
                      My Account
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        onClose();
                      }}
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors w-full text-left"
                    >
                      <User size={18} strokeWidth={1.5} />
                      Sign Out
                    </button>
                  </>
                )}

                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors"
                >
                  <Heart size={18} strokeWidth={1.5} />
                  My Wishlist
                </Link>

                <Link
                  href="/track-order"
                  onClick={onClose}
                  className="flex items-center gap-3 px-5 py-2.5 font-sans text-[14px] text-black hover:bg-gray-50 transition-colors"
                >
                  <Package size={18} strokeWidth={1.5} />
                  Track Order
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
