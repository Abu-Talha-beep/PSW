interface AdminStatCardProps {
  label: string;
  value: string;
  delta: string;
}

export function AdminStatCard({ label, value, delta }: AdminStatCardProps) {
  return (
    <article className="border border-border bg-surface p-6">
      <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-muted">{label}</p>
      <p className="mt-3 text-2xl font-light text-foreground tracking-wide">{value}</p>
      <p className="mt-2 text-[10px] uppercase tracking-wide text-foreground/60">{delta}</p>
    </article>
  );
}
