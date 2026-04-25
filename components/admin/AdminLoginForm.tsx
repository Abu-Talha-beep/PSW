'use client';

import { FormEvent, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function getSafeNextPath(nextPath: string | null): string {
  if (!nextPath) return '/admin';

  // Allow only in-app admin paths to avoid open redirects.
  if (!nextPath.startsWith('/admin')) {
    return '/admin';
  }

  return nextPath;
}

export function AdminLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(data?.message || 'Login failed. Please check your credentials.');
        return;
      }

      const nextPath = getSafeNextPath(searchParams.get('next'));
      router.replace(nextPath);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black px-4 py-12 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-10 border border-white/10">
        <div className="text-center mb-8">
          <p className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-2">Premium Sports Wear</p>
          <h1 className="text-2xl font-light tracking-[0.1em] uppercase text-foreground">Admin Login</h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="mb-2 block text-[11px] tracking-[0.1em] uppercase text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full border-b border-border bg-transparent px-0 py-2 text-sm focus:border-foreground focus:outline-none transition-colors"
              placeholder="admin@premiumsportswear.co.uk"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-[11px] tracking-[0.1em] uppercase text-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full border-b border-border bg-transparent px-0 py-2 text-sm focus:border-foreground focus:outline-none transition-colors"
              placeholder="Enter password"
              required
            />
          </div>

          {error && <p className="bg-red-50 px-4 py-3 text-[12px] text-red-600 border border-red-100">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black px-4 py-4 text-[11px] font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
