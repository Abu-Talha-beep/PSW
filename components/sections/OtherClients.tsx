'use client';

import Image from 'next/image';

const clients = [
  { name: 'Sport England', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=Sport+England' },
  { name: 'England Rugby', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=England+Rugby' },
  { name: 'UK Active', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=UK+Active' },
  { name: 'RFU', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=RFU' },
  { name: 'FA', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=FA' },
  { name: 'Sport Wales', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=Sport+Wales' },
  { name: 'NHS Sport', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=NHS+Sport' },
  { name: 'Youth Sport Trust', logo: 'https://placehold.co/200x100/f5f5f5/888888?text=YST' },
];

export function OtherClients() {
  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-foreground">
            Trusted By
          </h2>
          <p className="text-[12px] tracking-[0.08em] uppercase text-muted mt-3">
            Leading organisations across the UK
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {clients.map((client) => (
            <div key={client.name} className="group">
              <div className="relative w-28 h-14 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-500">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
