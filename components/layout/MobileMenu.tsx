'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem } from '@/types';

const fallbackNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/store', children: [] },
  { label: 'About', href: '/about' },
  { label: 'Contact Us', href: '/contact-us' },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [navItems, setNavItems] = useState<NavItem[]>(fallbackNav);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/navigation')
      .then(r => r.json())
      .then(d => { if (d.navigation) setNavItems(d.navigation); })
      .catch(() => {});
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50"
            onClick={onClose}
          />

          {/* Menu panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-y-0 left-0 w-full max-w-sm bg-white z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <span className="text-[13px] font-medium tracking-[0.15em] uppercase">
                Menu
              </span>
              <button
                onClick={onClose}
                className="p-1 hover:opacity-60 transition-opacity"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-border-light">
                  {item.children && item.children.length > 0 ? (
                    <>
                      <button
                        onClick={() =>
                          setExpandedItem(expandedItem === item.label ? null : item.label)
                        }
                        className="flex items-center justify-between w-full px-6 py-4 text-left"
                      >
                        <span className="text-[12px] font-medium tracking-[0.12em] uppercase text-foreground">
                          {item.label}
                        </span>
                        {expandedItem === item.label ? (
                          <Minus className="w-4 h-4 text-muted" />
                        ) : (
                          <Plus className="w-4 h-4 text-muted" />
                        )}
                      </button>

                      <AnimatePresence>
                        {expandedItem === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block px-10 py-3 text-[11px] tracking-[0.08em] uppercase text-muted hover:text-foreground transition-colors"
                                onClick={onClose}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-6 py-4 text-[12px] font-medium tracking-[0.12em] uppercase text-foreground hover:opacity-60 transition-opacity"
                      onClick={onClose}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Footer links */}
            <div className="border-t border-border px-6 py-5 space-y-3">
              <Link href="/my-account" className="block text-[11px] tracking-[0.1em] uppercase text-muted hover:text-foreground transition-colors" onClick={onClose}>
                Account
              </Link>
              <Link href="/contact-us" className="block text-[11px] tracking-[0.1em] uppercase text-muted hover:text-foreground transition-colors" onClick={onClose}>
                Contact
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
