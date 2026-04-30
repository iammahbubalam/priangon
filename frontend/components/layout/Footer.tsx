"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FooterSection, SiteConfig } from "@/lib/data";
import { useState, useEffect } from "react";

interface FooterProps {
  siteConfig: SiteConfig;
  footerSections: FooterSection[];
}

export function Footer({ siteConfig, footerSections }: FooterProps) {
  const pathname = usePathname();
  const [openSection, setOpenSection] = useState<string>("GET IN TOUCH");
  const [featureIndex, setFeatureIndex] = useState(0);

  // Auto-rotate mobile features
  useEffect(() => {
    const timer = setInterval(() => {
      setFeatureIndex((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? "" : section);
  };

  const features = [
    {
      title: "Support 24/7",
      desc: "24-Hour Customer Support",
      sub: "We're here to help.",
      icon: (
        <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
      )
    },
    {
      title: "Easy Return",
      desc: "30 Days Return Policy",
      sub: "Hassle-free returns.",
      icon: (
        <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
      )
    },
    {
      title: "100% Secure",
      desc: "Safe Checkout Guarenteed",
      sub: "Your data is safe.",
      icon: (
        <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
      )
    }
  ];

  return (
    <footer className="w-full flex flex-col mt-10 md:mt-20">
      {/* Feature Bar - Desktop Grid, Mobile Carousel */}
      <div className="bg-white py-12 md:py-16 border-t border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4">
          {/* Desktop View */}
          <div className="hidden md:grid grid-cols-3 gap-8 text-center">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="mb-3">{f.icon}</div>
                <h5 className="text-sm font-bold text-black uppercase tracking-wider">{f.title}</h5>
                <p className="text-xs text-black">{f.desc}</p>
                <p className="text-[11px] text-zinc-500 italic mt-0.5">{f.sub}</p>
              </div>
            ))}
          </div>

          {/* Mobile View Carousel */}
          <div className="md:hidden flex flex-col items-center text-center">
            <div className="mb-3">{features[featureIndex].icon}</div>
            <h5 className="text-[13px] font-bold text-black uppercase tracking-[0.2em]">{features[featureIndex].title}</h5>
            <p className="text-xs text-[#555555] mt-1">{features[featureIndex].desc}</p>
            <p className="text-[11px] text-[#999999] italic mt-0.5">{features[featureIndex].sub}</p>
            
            {/* Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === featureIndex ? "w-1.5 bg-[#222222]" : "w-1.5 bg-[#d1d5db]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Dark Section - Accordions on Mobile */}
      <div className="bg-[#0f0f0f] py-2 md:py-24">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-col md:grid md:grid-cols-4 md:gap-8 justify-items-center md:justify-items-start">
          
          {/* Column 1: Get in Touch */}
          <div className="flex flex-col w-full border-b border-[#1f1f1f] md:border-none py-5 md:py-0">
            <div className="flex justify-between items-center cursor-pointer md:cursor-auto" onClick={() => toggleSection("GET IN TOUCH")}>
              <h4 className="text-white font-sans font-bold text-sm tracking-widest uppercase md:mb-8">
                Get in Touch
              </h4>
              <span className="text-white text-lg font-light md:hidden">{openSection === "GET IN TOUCH" ? "−" : "+"}</span>
            </div>
            <ul className={`${openSection === "GET IN TOUCH" ? "block" : "hidden"} md:block space-y-4 text-[13px] text-zinc-400 font-light mt-4 md:mt-0`}>
              <li>
                <Link href="/contact" className="hover:text-red-600 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Policies */}
          <div className="flex flex-col w-full border-b border-[#1f1f1f] md:border-none py-5 md:py-0">
            <div className="flex justify-between items-center cursor-pointer md:cursor-auto" onClick={() => toggleSection("POLICIES")}>
              <h4 className="text-white font-sans font-bold text-sm tracking-widest uppercase md:mb-8">
                Policies
              </h4>
              <span className="text-white text-lg font-light md:hidden">{openSection === "POLICIES" ? "−" : "+"}</span>
            </div>
            <ul className={`${openSection === "POLICIES" ? "block" : "hidden"} md:block space-y-4 text-[13px] text-zinc-400 font-light mt-4 md:mt-0`}>
              <li>
                <Link href="/track-order" className="hover:text-red-600 transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-red-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-red-600 transition-colors">
                  Return/Exchange & Refund
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-red-600 transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-red-600 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Link */}
          <div className="flex flex-col w-full border-b border-[#1f1f1f] md:border-none py-5 md:py-0">
            <div className="flex justify-between items-center cursor-pointer md:cursor-auto" onClick={() => toggleSection("QUICK LINK")}>
              <h4 className="text-white font-sans font-bold text-sm tracking-widest uppercase md:mb-8">
                Quick Link
              </h4>
              <span className="text-white text-lg font-light md:hidden">{openSection === "QUICK LINK" ? "−" : "+"}</span>
            </div>
            <ul className={`${openSection === "QUICK LINK" ? "block" : "hidden"} md:block space-y-4 text-[13px] text-zinc-400 font-light mt-4 md:mt-0`}>
              <li>
                <Link href="/" className="hover:text-red-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-red-600 transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-red-600 transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="flex flex-col w-full border-b border-[#1f1f1f] md:border-none py-5 md:py-0">
            <div className="flex justify-between items-center cursor-pointer md:cursor-auto" onClick={() => toggleSection("NEWSLETTER SIGNUP")}>
              <h4 className="text-white font-sans font-bold text-sm tracking-widest uppercase md:mb-8">
                Newsletter Signup
              </h4>
              <span className="text-white text-lg font-light md:hidden">{openSection === "NEWSLETTER SIGNUP" ? "−" : "+"}</span>
            </div>
            <ul className={`${openSection === "NEWSLETTER SIGNUP" ? "block" : "hidden"} md:block space-y-4 text-[13px] text-zinc-400 font-light mt-4 md:mt-0`}>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Subscribe to our emails
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom White Section */}
      <div className="bg-white py-4 md:py-6 flex flex-col items-center justify-center text-center px-4 mb-16 md:mb-0">
        <p className="text-[11px] md:text-xs text-[#555555] mb-1 font-medium">
          Copyright © 2026 <span className="text-[#dc2626] font-bold">PRIANGON</span> all reserved SKb Antu.
        </p>
        <p className="text-[11px] md:text-xs text-[#555555] font-medium">
          Powered by <span className="text-[#dc2626] font-bold">ECOMMERCE SOLUTION BD 01619421979</span>
        </p>
      </div>
    </footer>
  );
}
