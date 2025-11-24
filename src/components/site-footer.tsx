"use client";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-black/5 bg-white/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} Allexanderb</p>
        <p>Gemaakt door Allexander Bergmans - {year}.</p>
      </div>
    </footer>
  );
}

