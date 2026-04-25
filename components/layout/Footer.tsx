'use client';

import Link from 'next/link';
import { footerLinks } from '@/lib/data/navigation';

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 text-center">
          <p className="text-[11px] tracking-[0.15em] uppercase text-white/60 mb-6">
            Subscribe and get 10% off on your first order
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 bg-transparent border border-white/30 text-[12px] text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors"
            />
            <Link
              href="/email-signup"
              className="px-6 py-3 bg-white text-black text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-white/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/60 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:talhamian853@gmail.com"
                  className="text-[12px] tracking-[0.05em] uppercase text-white/80 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923438497877"
                  className="text-[12px] tracking-[0.05em] uppercase text-white/80 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Store */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/60 mb-5">
              Store
            </h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] tracking-[0.05em] uppercase text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/60 mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] tracking-[0.05em] uppercase text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.15em] uppercase text-white/60 mb-5">
              Premium Sports Wear
            </h4>
            <p className="text-[12px] text-white/50 leading-relaxed">
              UK-based supplier of premium activewear, leisurewear, and sporting goods for sports clubs, schools, businesses, and charities.
            </p>
            {/* Social */}
            <div className="flex gap-4 mt-5">
              <a
                href="#"
                className="text-[11px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-[11px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.1em] uppercase text-white/30">
            © 2026 Premium Sports Wear. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-[10px] tracking-[0.1em] uppercase text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[10px] tracking-[0.1em] uppercase text-white/30 hover:text-white/60 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
