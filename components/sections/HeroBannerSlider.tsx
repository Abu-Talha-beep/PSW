'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta_text: string;
  cta_href: string;
  gradient: string;
  image_url?: string;
}

const defaultBanners: Banner[] = [
  {
    id: '1',
    title: 'New Collection',
    subtitle: 'Discover the latest arrivals in premium sportswear',
    cta_text: 'Shop Now',
    cta_href: '/store',
    gradient: 'from-neutral-800 to-neutral-900',
  },
  {
    id: '2',
    title: 'Custom Kit Builder',
    subtitle: 'Design your team\'s unique identity',
    cta_text: 'Explore Clubs',
    cta_href: '/store/clubs',
    gradient: 'from-neutral-700 to-neutral-900',
  },
  {
    id: '3',
    title: 'New Season 2026',
    subtitle: 'Fresh drops — be the first to wear them',
    cta_text: 'Explore',
    cta_href: '/store/shop/activewear',
    gradient: 'from-neutral-800 to-black',
  },
  {
    id: '4',
    title: 'Outlet — Up to 50% Off',
    subtitle: 'Premium kit at unbeatable prices',
    cta_text: 'Shop Outlet',
    cta_href: '/store/shop/the-ycs-outlet',
    gradient: 'from-neutral-700 to-neutral-800',
  },
];

export function HeroBannerSlider() {
  const [banners, setBanners] = useState<Banner[]>(defaultBanners);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    async function fetchBanners() {
      try {
        const res = await fetch('/api/banners');
        const data = await res.json();
        if (data.banners && data.banners.length > 0) {
          setBanners(data.banners);
          setCurrent(0);
        }
      } catch {
        // fallback to default
      }
    }
    fetchBanners();
  }, []);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const goToPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  // Auto-rotation
  useEffect(() => {
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [goToNext]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  if (!banners.length) return null;

  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[80vh] overflow-hidden" aria-label="Hero banner">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={banners[current].id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className={`absolute inset-0 bg-gradient-to-br ${banners[current].gradient || 'from-neutral-800 to-black'}`}
        >
          {banners[current].image_url ? (
            <div
              className="absolute inset-0 bg-center bg-cover"
              style={{ backgroundImage: `url(${banners[current].image_url})` }}
            />
          ) : null}

          {/* Darken overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="relative h-full max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-center text-center">
            <div className="max-w-2xl">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-[11px] tracking-[0.2em] uppercase text-white/60 mb-4"
              >
                Premium Sports Wear
              </motion.p>
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-3xl sm:text-4xl lg:text-6xl font-light text-white uppercase tracking-[0.08em] leading-tight"
              >
                {banners[current].title}
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-sm sm:text-base text-white/60 mt-4 max-w-lg mx-auto tracking-wide"
              >
                {banners[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Link
                  href={banners[current].cta_href || '#'}
                  className="inline-block mt-8 px-10 py-3.5 border border-white text-white text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-all duration-300"
                >
                  {banners[current].cta_text || 'Shop Now'}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className={`w-2 h-2 transition-all duration-300 ${
              i === current ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
