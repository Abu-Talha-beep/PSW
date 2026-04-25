'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CategoryTile {
  title: string;
  image: string;
  href: string;
  color: string;
}

const defaultTiles: Record<string, Partial<CategoryTile>> = {
  leisurewear: {
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop&q=80',
  },
  activewear: {
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=1000&fit=crop&q=80',
  },
  playerequipment: {
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=1000&fit=crop&q=80',
  },
  fashionwear: {
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop&q=80',
  },
  rugbygear: {
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=1000&fit=crop&q=80',
  },
};

const fallbackTiles: CategoryTile[] = [
  {
    title: 'Leisurewear',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop&q=80',
    href: '/store/shop/leisurewear',
    color: '',
  },
  {
    title: 'Activewear',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=1000&fit=crop&q=80',
    href: '/store/shop/activewear',
    color: '',
  },
  {
    title: 'Player Equipment',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=1000&fit=crop&q=80',
    href: '/store/shop/playerequipment',
    color: '',
  },
];

export function CategoryTiles() {
  const [tiles, setTiles] = useState<CategoryTile[]>(fallbackTiles);

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        if (data.categories && data.categories.length > 0) {
          const dynamicTiles = data.categories.map((cat: { name: string; slug: string }) => {
            const defaults = defaultTiles[cat.slug] || {
              image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&h=1000&fit=crop&q=80',
            };
            return {
              title: cat.name,
              href: `/store/shop/${cat.slug}`,
              color: '',
              ...defaults,
            };
          });
          setTiles(dynamicTiles);
        }
      } catch {
        // use fallbacks
      }
    }
    loadCategories();
  }, []);

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-foreground">
          Shop by Category
        </h2>
        <p className="text-[12px] tracking-[0.08em] uppercase text-muted mt-3">
          Find exactly what your team needs
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {tiles.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="group relative block aspect-[3/4] overflow-hidden"
          >
            <Image
              src={tile.image}
              alt={tile.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-500" />
            {/* Title */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-[13px] sm:text-[15px] font-medium text-white uppercase tracking-[0.15em]">
                {tile.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
