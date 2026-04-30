"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HeroSlide } from "@/lib/data";
import { useIntro } from "@/context/IntroContext";
import { AnnouncementTicker } from "@/components/layout/AnnouncementBar";

interface HeroCinematicProps {
  slides: HeroSlide[];
}

export function HeroCinematic({ slides }: HeroCinematicProps) {
  const [current, setCurrent] = useState(0);
  const { isIntroComplete } = useIntro();

  const next = () => setCurrent((prevIdx) => (prevIdx + 1) % slides.length);
  const prev = () => setCurrent((prevIdx) => (prevIdx - 1 + slides.length) % slides.length);

  // Preload next image for performance
  useEffect(() => {
    if (slides.length > 1) {
      const next = (current + 1) % slides.length;
      if (slides[next]?.image) {
        const img = new window.Image();
        img.src = slides[next].image;
      }
    }
  }, [current, slides]);

  // Auto-rotate slides - Slower for premium feel (8s)
  useEffect(() => {
    if (!isIntroComplete || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length, isIntroComplete]);

  if (!slides || slides.length === 0) return null;

  // Helper to get alignment classes
  const getAlignmentClasses = (align: string = "center") => {
    switch (align) {
      case "left":
        return "items-start text-left pl-10 md:pl-20";
      case "right":
        return "items-end text-right pr-10 md:pr-20";
      case "center":
      default:
        return "items-center text-center";
    }
  };

  // Helper to get text color classes
  const getTextClasses = (color: string = "white") => {
    return color === "black" ? "text-primary" : "text-canvas";
  };

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[current];
  const alignClass = getAlignmentClasses(currentSlide.alignment);
  const textClass = getTextClasses(currentSlide.textColor);
  const isDarkText = currentSlide.textColor === "black";

  return (
    // Hero redesigned for cinematic banner aspect ratio
    <section className="relative h-[60dvh] md:h-[75dvh] min-h-[400px] w-full overflow-hidden bg-[#0A0A0A]">
      {/* Background Images with Ken Burns Effect */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          {currentSlide.image ? (
            <motion.div
              className="relative w-full h-full"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: "linear" }}
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
            </motion.div>
          ) : (
            <div className="w-full h-full bg-primary" />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Content Layer - Redesigned to be CMS-driven and conditionally rendered */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="w-full max-w-[1400px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 items-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Left Column: Graphic Typography (Conditional) */}
            <motion.div
              className="flex flex-col items-start justify-center"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {currentSlide.subtitle && currentSlide.subtitle.trim() !== "" && (
                <div className="relative z-10 flex flex-col pt-4">
                  <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                    {currentSlide.subtitle}
                  </h2>
                </div>
              )}
            </motion.div>

            {/* Center Column: Focus */}
            <div className="hidden md:block" />

            {/* Right Column: Branding / Title (Conditional) */}
            <motion.div
              className="flex flex-col items-end text-right"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="flex flex-col items-end">
                {currentSlide.title && currentSlide.title.trim() !== "" && (
                   <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-4 text-white">
                      {currentSlide.title}
                   </h1>
                )}
                
                {currentSlide.description && currentSlide.description.trim() !== "" && (
                  <p className="text-sm md:text-xl font-bold tracking-[0.1em] text-white/90 uppercase">
                    {currentSlide.description}
                  </p>
                )}

                {/* Call to Action Button (Only if buttonText exists and is not 'EXPLORE') */}
                {currentSlide.buttonText && 
                 currentSlide.buttonText.trim() !== "" && 
                 currentSlide.buttonText.toUpperCase() !== "EXPLORE" && (
                  <Link
                    href={currentSlide.buttonLink || "/shop"}
                    className="mt-8 pointer-events-auto group relative px-8 py-3 bg-accent text-primary font-bold text-xs uppercase tracking-widest transition-all duration-300"
                  >
                    <span className="relative z-10">{currentSlide.buttonText}</span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Production-Style Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 z-40 flex items-center justify-between px-4 md:px-10 pointer-events-none">
        <button
          onClick={prev}
          className="pointer-events-auto w-10 h-10 md:w-12 md:h-12 bg-[#212121] hover:bg-red-600 text-white flex items-center justify-center transition-colors duration-300 group"
          aria-label="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={next}
          className="pointer-events-auto w-10 h-10 md:w-12 md:h-12 bg-[#212121] hover:bg-red-600 text-white flex items-center justify-center transition-colors duration-300 group"
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Navigation Indicators */}
      <div className="absolute bottom-28 left-0 right-0 z-20 flex justify-center gap-4 pointer-events-none">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`pointer-events-auto w-2 h-2 rounded-full transition-all duration-300 ${idx === current ? "bg-accent w-8" : "bg-white/40 hover:bg-white/60"}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* L9: Ticker at the bottom of Hero */}
      <div className="absolute bottom-0 left-0 right-0 z-30 flex flex-col">
        <AnnouncementTicker />
      </div>
    </section>
  );
}
