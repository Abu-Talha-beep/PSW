import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-light text-foreground mb-4 tracking-widest">404</h1>
      <h2 className="text-[14px] font-medium tracking-[0.2em] uppercase text-foreground mb-8">
        Page Not Found
      </h2>
      <p className="text-[12px] text-muted mb-10 max-w-md uppercase tracking-[0.1em]">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        href="/"
        className="px-8 py-3 bg-black text-white text-[11px] font-medium uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
