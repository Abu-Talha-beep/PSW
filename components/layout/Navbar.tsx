'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, User, Heart, Menu, X, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { MobileMenu } from './MobileMenu';
import { NavItem } from '@/types';

const defaultNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/store', children: [] },
  { label: 'About', href: '/about' },
  { label: 'Contact Us', href: '/contact-us' },
];

export function Navbar() {
  const [navItems, setNavItems] = useState<NavItem[]>(defaultNav);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const totalItems = useCartStore((s) => s.totalItems);
  const openCart = useCartStore((s) => s.openCart);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    async function loadNav() {
      try {
        const res = await fetch('/api/navigation');
        const data = await res.json();
        if (data.navigation) {
          setNavItems(data.navigation);
        }
      } catch (err) {
        console.error('Failed to load navigation:', err);
      }
    }
    loadNav();
  }, []);

  // Track scroll for sticky effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 w-full bg-white border-b ${
          scrolled ? 'border-border' : 'border-border-light'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 hover:opacity-60 transition-opacity"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Desktop Navigation — Left */}
            <nav className="hidden lg:flex items-center gap-8" ref={dropdownRef}>
              {navItems.map((item) => (
                <div key={item.label} className="relative">
                  {item.children && item.children.length > 0 ? (
                    <button
                      onClick={() =>
                        setActiveDropdown(activeDropdown === item.label ? null : item.label)
                      }
                      className="flex items-center gap-1 text-[11px] font-medium tracking-[0.12em] uppercase text-foreground hover:opacity-60 transition-opacity nav-link-underline"
                      aria-expanded={activeDropdown === item.label}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href || '/'}
                      className="text-[11px] font-medium tracking-[0.12em] uppercase text-foreground hover:opacity-60 transition-opacity nav-link-underline"
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {item.children && item.children.length > 0 && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-4 w-56 bg-white border border-border shadow-sm z-50">
                      <div className="py-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-2.5 text-[11px] tracking-[0.08em] uppercase text-foreground hover:bg-surface-alt transition-colors"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Logo — Center */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
              aria-label="Premium Sports Wear home"
            >
              <span className="text-[15px] sm:text-[17px] font-medium tracking-[0.2em] uppercase text-foreground whitespace-nowrap">
                Premium Sports Wear
              </span>
            </Link>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden sm:block p-1 hover:opacity-60 transition-opacity"
                aria-label="Search"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              {/* Account */}
              <Link
                href="/my-account"
                className="hidden sm:block p-1 hover:opacity-60 transition-opacity"
                aria-label="My account"
              >
                <User className="w-[18px] h-[18px]" />
              </Link>

              {/* Wishlist */}
              <button
                className="hidden sm:block p-1 hover:opacity-60 transition-opacity"
                aria-label="Wishlist"
              >
                <Heart className="w-[18px] h-[18px]" />
              </button>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-1 hover:opacity-60 transition-opacity"
                aria-label="Shopping cart"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {mounted && totalItems() > 0 && (
                  <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-foreground text-white text-[9px] font-medium flex items-center justify-center rounded-full">
                    {totalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="pb-4">
              <div className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  placeholder="Search products, clubs, categories..."
                  className="w-full pl-7 pr-8 py-3 bg-transparent border-b border-foreground text-sm focus:outline-none placeholder:text-muted"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1 hover:opacity-60 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
