import { ArrowUpRight, Send } from "lucide-react";
import { hackathon } from "@/data/event";

export function HackathonSubmissionBanner() {
  return (
    <aside
      aria-label="Hackathon project submission"
      className="relative z-10 mx-auto mb-10 max-w-6xl overflow-hidden rounded-2xl border border-pink/40 bg-[#21103e] p-5 text-white shadow-[0_18px_60px_-28px_rgba(208,38,112,0.5)] sm:mb-12 sm:p-6"
    >
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-pink/15 blur-3xl" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff9ec7]">
            <Send aria-hidden className="h-3.5 w-3.5" />
            Hackathon submissions
          </p>
          <h2 className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl">
            Submit your hackathon project
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Submit your team&apos;s hackathon project using the Google Form.
          </p>
        </div>
        <a
          href={hackathon.submissionHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-pink-fill px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-pink-fill-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Submit your project
          <ArrowUpRight aria-hidden className="h-4 w-4" />
          <span className="sr-only"> via Google Forms (opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}
