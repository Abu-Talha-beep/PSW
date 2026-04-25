'use client';

import Link from 'next/link';

export function HalfBannerRow() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
        {/* Sustainability Banner */}
        <Link
          href="/sustainability"
          className="group relative block h-48 sm:h-64 overflow-hidden bg-neutral-900"
        >
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
            <div>
              <p className="text-[10px] tracking-[0.15em] uppercase text-white/50 mb-2">
                Sustainability
              </p>
              <h3 className="text-xl sm:text-2xl font-light text-white uppercase tracking-[0.1em]">
                A Tree for Every Order
              </h3>
              <p className="text-[12px] text-white/50 mt-3 tracking-wide">
                Over 10,000 trees planted and counting
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </Link>

        {/* New Arrivals Banner */}
        <Link
          href="/store/shop/activewear"
          className="group relative block h-48 sm:h-64 overflow-hidden bg-neutral-800"
        >
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
            <div>
              <p className="text-[10px] tracking-[0.15em] uppercase text-white/50 mb-2">
                Just Dropped
              </p>
              <h3 className="text-xl sm:text-2xl font-light text-white uppercase tracking-[0.1em]">
                New Season 2026
              </h3>
              <p className="text-[12px] text-white/50 mt-3 tracking-wide">
                Explore the latest activewear collection
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </Link>
      </div>
    </section>
  );
}
