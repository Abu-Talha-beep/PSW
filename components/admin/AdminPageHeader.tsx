interface AdminPageHeaderProps {
  title: string;
  description?: string;
  actionLabel?: string;
}

export function AdminPageHeader({ title, description, actionLabel }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-foreground">
          {title}
        </h1>
        {description && <p className="text-[12px] text-muted mt-2 max-w-3xl">{description}</p>}
      </div>
      {actionLabel && (
        <button
          type="button"
          className="inline-flex items-center justify-center bg-black px-6 py-3 text-[11px] font-medium tracking-[0.15em] uppercase text-white transition-colors hover:bg-neutral-800"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
