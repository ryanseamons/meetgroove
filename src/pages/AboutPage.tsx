import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMMERCE_CONFIG } from '../config/commerce';
import type { ModalTopic } from '../components/InquiryModal';
import type { RoutePath } from '../components/Navbar';

export function AboutPage({
  onNavigate,
  onOpenModal,
}: {
  onNavigate: (path: RoutePath) => void;
  onOpenModal: (topic: ModalTopic) => void;
}) {
  return (
    <div className="table-surface pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
            2020 → 2026
          </span>
          <h1 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-white">
            The story behind Groove
          </h1>
        </div>

        <div className="space-y-5 font-[var(--font-serif)] text-lg text-slate-200 leading-[1.8]">
          <p>
            I started Groove in 2020 with a straightforward frustration: too many smart, capable
            people were unhappy at work, and almost nobody was having real conversations about why.
          </p>
          <p>
            Drawing from proven card-sort traditions (including Knowdell Career Values, Stanford
            Values, and Instructure Drivers) we tested 50 single-word career drivers with over a
            hundred employees, managers, and HR leaders. Then we printed physical matte-navy decks
            and paired them with what other card sorts left out: a Past / Future / Present
            conversation guide and a 1-page Career Roadmap built around small experiments.
          </p>
          <blockquote className="my-6 border-l-2 border-[#f08d27] pl-5 italic text-slate-100">
            &ldquo;Our money is on human intelligence, not artificial intelligence, as the solution
            for creating better places to work.&rdquo;
            <span className="mt-1 block not-italic font-mono text-xs text-slate-400">
              — Original meetgroove.com homepage, September 2020
            </span>
          </blockquote>
          <p>
            That 2020 line makes me smile today. Since then, I became COO and Executive Producer at{' '}
            <a
              href="https://latitude.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#64d9ff] underline underline-offset-4"
            >
              Latitude
            </a>
            , where we build AI-native games like AI Dungeon and Voyage. I use AI every day, and I
            believe in that 2020 line even more strongly now.
          </p>
          <p>
            AI can rewrite your resume, brainstorm twenty career tracks, and draft a five-year plan
            in ten seconds. What it cannot do is feel which parts of your week drain you, decide
            whether you would trade stability for autonomy this year, or look a manager in the eye
            and ask for a change. That is why there is zero AI inside the Career Cards exercise. The
            cards stay blank of definitions so you do the thinking yourself.
          </p>
          <p>
            In 2026, I rebuilt Groove so anyone can sort the full 50-card deck online for free with
            no login, whether you are sitting alone at a coffee shop or sharing your screen on a
            Tuesday 1:1.
          </p>
        </div>

        <div className="rounded-2xl border border-white/12 bg-[#0d2238]/85 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-[var(--font-display)] font-bold text-white">
              Want to see what else I&apos;m building or writing?
            </p>
            <p className="text-sm text-slate-300">
              Essays, projects, and background live at ryanseamons.com.
            </p>
          </div>
          <a
            href={COMMERCE_CONFIG.ryanseamonsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-5 py-2.5 text-sm font-medium text-white hover:border-[#64d9ff]/60 hover:text-[#64d9ff] transition-colors shrink-0"
          >
            ryanseamons.com <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/cards')}
            className="inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] hover:bg-[#ff9f3c] cursor-pointer"
          >
            Sort the 50 Career Cards free
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('physical-deck')}
            className="rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 cursor-pointer"
          >
            Order the physical deck ($49)
          </button>
        </div>
      </div>
    </div>
  );
}
