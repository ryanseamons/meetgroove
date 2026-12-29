import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GrooveMark } from './Brand';

export type RoutePath = '/' | '/cards' | '/partner' | '/guides' | '/teams' | '/essays' | '/about';

export function Navbar({
  route,
  onNavigate,
}: {
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
}) {
  const [open, setOpen] = useState(false);

  const navItems: { path: RoutePath; label: string }[] = [
    { path: '/cards', label: 'Career Cards' },
    { path: '/guides', label: 'Guides' },
    { path: '/teams', label: 'Teams & Workshops' },
    { path: '/essays', label: 'Essays' },
    { path: '/about', label: 'About' },
  ];

  const go = (path: RoutePath) => {
    setOpen(false);
    onNavigate(path);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/8 bg-[#081b2e]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => go('/')}
          className="inline-flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <GrooveMark className="w-7 h-7 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-[var(--font-display)] text-lg font-extrabold tracking-[-0.03em] text-white">
            groove
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const active = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#f08d27]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => go('/cards')}
            className="rounded-full bg-[#f08d27] px-4 py-2 text-sm font-semibold text-[#081b2e] shadow-sm hover:bg-[#ff9e3b] transition-colors cursor-pointer"
          >
            Try 10 Cards Free
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#081b2e] px-4 pb-5 pt-3 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => go(item.path)}
              className={`block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium ${
                route === item.path ? 'bg-white/10 text-[#f08d27]' : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('/cards')}
            className="mt-2 w-full rounded-full bg-[#f08d27] px-4 py-2.5 text-sm font-semibold text-[#081b2e]"
          >
            Try 10 Cards Free
          </button>
        </div>
      )}
    </header>
  );
}
