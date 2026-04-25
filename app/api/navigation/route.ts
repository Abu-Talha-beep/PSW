import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { dbGetCategories } from '@/lib/supabase/db';
export async function GET() {
  try {
    const categoriesData = await dbGetCategories();

    const mainNavigation = [
      { label: 'Home', href: '/' },
      {
        label: 'Shop',
        href: '/store',
        children: categoriesData.map(cat => ({
          label: cat.name,
          href: `/store/shop/${cat.slug}`
        }))
      },
      { label: 'About', href: '/about' },
      { label: 'Contact Us', href: '/contact-us' },
    ];

    return NextResponse.json({ navigation: mainNavigation });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
