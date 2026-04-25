'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import {
  FileText,
  LayoutDashboard,
  Mail,
  Package,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { adminNav } from '@/lib/admin/navigation';
import { AdminRole } from '@/lib/admin/types';

interface AdminShellProps {
  children: React.ReactNode;
  adminName: string;
  adminEmail: string;
  adminRole: AdminRole;
}

function getNavIcon(href: string) {
  if (href === '/admin') return LayoutDashboard;
  if (href.startsWith('/admin/products')) return Package;
  if (href.startsWith('/admin/orders')) return ShoppingCart;
  if (href.startsWith('/admin/customers')) return Users;
  if (href.startsWith('/admin/messages')) return Mail;
  if (href.startsWith('/admin/content')) return FileText;
  return LayoutDashboard;
}

const SIDEBAR_STORAGE_KEY = 'admin.sidebar.collapsed';

function subscribeSidebarState(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleChange = () => onStoreChange();
  window.addEventListener('storage', handleChange);
  window.addEventListener('admin-sidebar-changed', handleChange as EventListener);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener('admin-sidebar-changed', handleChange as EventListener);
  };
}

function getSidebarSnapshot() {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
}

function getSidebarServerSnapshot() {
  return false;
}

export function AdminShell({ children, adminName, adminEmail, adminRole }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const sidebarCollapsed = useSyncExternalStore(
    subscribeSidebarState,
    getSidebarSnapshot,
    getSidebarServerSnapshot
  );

  const visibleNav = adminNav.filter(
    (item) => !item.roles || item.roles.includes(adminRole) || adminRole === 'super-admin'
  );

  const effectiveCollapsed = sidebarCollapsed;

  const toggleSidebar = () => {
    const next = effectiveCollapsed ? '0' : '1';
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next);
    window.dispatchEvent(new Event('admin-sidebar-changed'));
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-surface-alt">
      <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <aside
          className={`hidden shrink-0 bg-black p-6 text-white transition-all duration-300 lg:flex lg:flex-col ${
            effectiveCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          <div className="border-b border-white/20 pb-6 mb-6">
            <div className="flex items-start justify-between gap-3">
              {!effectiveCollapsed && (
                <div>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-white/50 mb-1">Premium Sports Wear</p>
                  <h2 className="text-lg font-light tracking-[0.1em] uppercase">Admin</h2>
                </div>
              )}
              <button
                type="button"
                onClick={toggleSidebar}
                className="text-white/50 hover:text-white transition-colors"
                title={effectiveCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {effectiveCollapsed ? '→' : '←'}
              </button>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            {visibleNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = getNavIcon(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 text-[11px] tracking-[0.1em] uppercase transition-colors ${
                    active ? 'bg-white text-black font-medium' : 'text-white/60 hover:bg-white/10 hover:text-white'
                  } ${effectiveCollapsed ? 'px-0 text-center' : ''}`}
                  title={item.label}
                >
                  <span
                    className={`flex items-center ${
                      effectiveCollapsed ? 'justify-center' : 'justify-start gap-3'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!effectiveCollapsed && <span>{item.label}</span>}
                  </span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className={`mt-auto w-full border border-white/30 px-4 py-3 text-[11px] tracking-[0.1em] uppercase text-white hover:bg-white hover:text-black transition-colors ${
              effectiveCollapsed ? 'px-0 text-center' : ''
            }`}
            title="Log out"
          >
            {effectiveCollapsed ? 'L' : 'Logout'}
          </button>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <header className="border border-border bg-surface px-6 py-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] tracking-[0.15em] uppercase text-muted mb-1">Signed in as</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-sm font-medium text-foreground">{adminName}</p>
                  <p className="text-[11px] text-muted">({adminEmail})</p>
                </div>
              </div>
              <div className="inline-flex border border-foreground px-3 py-1.5 text-[10px] font-medium tracking-[0.15em] uppercase text-foreground">
                {adminRole.replace('-', ' ')}
              </div>
            </div>
          </header>

          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
