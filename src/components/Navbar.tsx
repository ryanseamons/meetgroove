import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GrooveMark } from './Brand';

export type RoutePath =
  | '/'
  | '/cards'
  | '/tools'
  | '/partner'
  | '/guides'
  | '/teams'
  | '/essays'
  | '/about';

export function Navbar({
  route,
  onNavigate,
}: {
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
}) {
  const [open, setOpen] = useState(false);

  const isDarkSurface = route === '/cards' || route === '/partner';

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/cards', label: 'Career Cards' },
    { path: '/tools', label: 'Tools' },
    { path: '/guides', label: 'Guides' },
    { path: '/teams', label: 'Teams' },
    { path: '/essays', label: 'Essays' },
    { path: '/about', label: 'About' },
  ];

  const go = (path: RoutePath) => {
    setOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        isDarkSurface
          ? 'border-white/10 bg-[#081B2E]/95 text-[#F5F3EE]'
          : 'border-[#0D1F33]/10 bg-[#F4EFE6]/95 text-[#0D1F33]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => go('/')}
          className="inline-flex items-center gap-2.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F08D27] rounded-md"
        >
          <GrooveMark className="w-7 h-7 transition-transform duration-300 group-hover:rotate-12" />
          <span
            className={`font-[var(--font-display)] text-lg font-extrabold tracking-[-0.03em] ${
              isDarkSurface ? 'text-white' : 'text-[#0D1F33]'
            }`}
          >
            groove
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const active = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  isDarkSurface
                    ? active
                      ? 'text-[#F08D27] underline decoration-[#F08D27]/70 decoration-2 underline-offset-[6px]'
                      : 'text-slate-300 hover:text-white'
                    : active
                      ? 'text-[#0D1F33] underline decoration-[#F08D27] decoration-2 underline-offset-[6px]'
                      : 'text-[#4A5B6E] hover:text-[#0D1F33]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => go('/cards')}
            className="rounded-full bg-[#F08D27] px-4 py-2 text-sm font-semibold text-[#0D1F33] shadow-xs hover:bg-[#e5801b] transition-colors cursor-pointer"
          >
            Try 10 Cards Free
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden inline-flex items-center justify-center rounded-lg p-2 transition-colors cursor-pointer ${
            isDarkSurface
              ? 'text-slate-200 hover:bg-white/10 hover:text-white'
              : 'text-[#0D1F33] hover:bg-[#0D1F33]/8'
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          className={`md:hidden border-t px-4 pb-5 pt-3 space-y-1.5 ${
            isDarkSurface
              ? 'border-white/10 bg-[#081B2E]'
              : 'border-[#0D1F33]/10 bg-[#F4EFE6]'
          }`}
        >
          {navItems.map((item) => {
            const active = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                aria-current={active ? 'page' : undefined}
                className={`block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium cursor-pointer ${
                  isDarkSurface
                    ? active
                      ? 'bg-white/10 text-[#F08D27]'
                      : 'text-slate-200 hover:bg-white/5'
                    : active
                      ? 'bg-[#0D1F33]/8 text-[#0D1F33] font-semibold'
                      : 'text-[#4A5B6E] hover:bg-[#0D1F33]/5 hover:text-[#0D1F33]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => go('/cards')}
            className="mt-2 w-full rounded-full bg-[#F08D27] px-4 py-2.5 text-sm font-semibold text-[#0D1F33] hover:bg-[#e5801b] transition-colors cursor-pointer"
          >
            Try 10 Cards Free
          </button>
        </div>
      )}
    </header>
  );
}
