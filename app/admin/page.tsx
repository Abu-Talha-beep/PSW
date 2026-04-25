import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { dbGetDashboardStats, dbGetOrders, dbGetProducts } from '@/lib/supabase/db';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  let stats = { totalProducts: 0, totalOrders: 0, totalRevenue: 0 };
  let recentOrders: Record<string, unknown>[] = [];
  let lowStockProducts: Record<string, unknown>[] = [];

  try {
    stats = await dbGetDashboardStats();
    recentOrders = await dbGetOrders({ limit: 5 });
    lowStockProducts = await dbGetProducts({ limit: 10 });
  } catch {
    // DB may not be set up yet — show zeros
  }

  return (
    <div className="space-y-10">
      <AdminPageHeader
        title="Dashboard"
        description="Live operations snapshot across orders, customers, inventory, and sustainability."
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AdminStatCard label="Total Products" value={String(stats.totalProducts)} delta="+2 this week" />
        <AdminStatCard label="Total Orders" value={String(stats.totalOrders)} delta="All time" />
        <AdminStatCard label="Revenue" value={`£${stats.totalRevenue.toFixed(2)}`} delta="From paid orders" />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Orders */}
        <div className="border border-border bg-surface p-6 shadow-sm">
          <h2 className="text-[12px] font-medium tracking-[0.1em] uppercase text-foreground mb-6">Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p className="text-[11px] text-muted py-8 text-center uppercase tracking-[0.1em]">No orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-alt/50">
                  <tr>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Order #</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Customer</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Total</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o: Record<string, unknown>) => (
                    <tr key={o.id as string} className="border-b border-border-light hover:bg-surface-alt/30 transition-colors">
                      <td className="px-4 py-3 text-[11px] font-medium text-foreground">#{o.order_number as string}</td>
                      <td className="px-4 py-3 text-[11px] text-foreground">{o.customer_name as string}</td>
                      <td className="px-4 py-3 text-[11px] font-medium text-foreground">£{Number(o.total).toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block border border-foreground px-2 py-1 text-[9px] font-medium uppercase tracking-[0.1em]">
                          {o.fulfillment_status as string}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Products overview */}
        <div className="border border-border bg-surface p-6 shadow-sm">
          <h2 className="text-[12px] font-medium tracking-[0.1em] uppercase text-foreground mb-6">Low Stock</h2>
          {lowStockProducts.length === 0 ? (
            <p className="text-[11px] text-muted py-8 text-center uppercase tracking-[0.1em]">No products found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-alt/50">
                  <tr>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Name</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Category</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Price</th>
                    <th className="px-4 py-3 text-[10px] font-medium tracking-[0.1em] uppercase text-muted border-b border-border">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockProducts.map((p: Record<string, unknown>) => (
                    <tr key={p.id as string} className="border-b border-border-light hover:bg-surface-alt/30 transition-colors">
                      <td className="px-4 py-3 text-[11px] font-medium text-foreground">{p.name as string}</td>
                      <td className="px-4 py-3 text-[11px] text-foreground">{p.category_slug as string}</td>
                      <td className="px-4 py-3 text-[11px] font-medium text-foreground">£{Number(p.price).toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[11px] font-medium ${(p.stock_count as number) > 10 ? 'text-foreground' : 'text-red-600'}`}>
                          {p.stock_count as number}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Quick links */}
      <section className="border border-border bg-surface p-6 shadow-sm">
        <h2 className="text-[12px] font-medium tracking-[0.1em] uppercase text-foreground mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: 'Add Product', href: '/admin/products' },
            { label: 'Edit Banners', href: '/admin/content' },
            { label: 'View Orders', href: '/admin/orders' },
          ].map((item) => (
            <Link key={item.label} href={item.href}
              className="border border-border hover:border-foreground p-6 text-center transition-colors group">
              <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-muted group-hover:text-foreground">{item.label}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
