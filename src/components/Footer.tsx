import { ArrowUpRight } from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import { GrooveMark } from './Brand';
import type { RoutePath } from './Navbar';

export function Footer({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <footer className="no-print border-t border-white/10 bg-[#061423] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <GrooveMark className="w-6 h-6" />
              <span className="font-[var(--font-display)] text-base font-extrabold tracking-[-0.02em] text-white">
                groove
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Step-by-step tools for the conversations that matter most at work. Start with what drives you, not a five-year job title.
            </p>
            <p className="text-xs font-mono text-slate-500">
              Created by{' '}
              <a
                href={COMMERCE_CONFIG.ryanseamonsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#64d9ff] underline underline-offset-4 transition-colors"
              >
                Ryan Seamons
              </a>{' '}
              · Originally launched 2020, rebuilt 2026.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Groove</p>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/cards')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Career Cards (10-Card Taste)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/guides')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Field Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/teams')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Managers &amp; Workshops
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/essays')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Career Essays
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Groove
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
              ryanseamons.com
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`${COMMERCE_CONFIG.ryanseamonsUrl}/writing`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#64d9ff] transition-colors"
                >
                  Writing &amp; Patterns <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`${COMMERCE_CONFIG.ryanseamonsUrl}/projects/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#64d9ff] transition-colors"
                >
                  All Projects <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`${COMMERCE_CONFIG.ryanseamonsUrl}/about`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#64d9ff] transition-colors"
                >
                  About Ryan <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMMERCE_CONFIG.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {COMMERCE_CONFIG.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
