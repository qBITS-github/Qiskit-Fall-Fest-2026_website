import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hackathonWinners } from "@/data/hackathon-winners";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "QF";
}

export function HackathonWinners() {
  return (
    <Section id="results" className="bg-surface/20">
      <SectionHeading title="Winners" meta="3 projects · 2026" description="Meet the teams recognized for their work at QFF 2026." />
      <ol className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
        {hackathonWinners.map((winner, index) => {
          const advanced = winner.division === "Advanced";
          const accent = advanced
            ? "border-amber-400"
            : "border-violet-400/60";
          const badge = advanced
            ? "border-amber-400/40 bg-amber-400/10 text-amber-700 dark:text-amber-300"
            : "border-violet-400/40 bg-violet-400/10 text-violet-700 dark:text-violet-300";
          return (
            <li key={`${winner.division}-${index}`} className={`flex h-full flex-col rounded-2xl border ${accent} bg-surface p-5 shadow-[var(--shadow-1)] sm:p-6`}>
              <h3 className={`mb-4 min-h-12 font-display text-sm font-bold leading-snug sm:text-base ${advanced ? "text-amber-700 dark:text-amber-300" : "text-violet-700 dark:text-violet-300"}`}>
                {winner.trackName}
              </h3>

              <div className="flex min-h-[5.5rem] items-start gap-4">
                {winner.logoHref ? (
                  <div className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-surface-2">
                    <Image src={winner.logoHref} alt={`${winner.teamName} logo`} fill sizes="56px" className="object-contain p-1" />
                  </div>
                ) : (
                  <div aria-hidden className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border font-display text-lg font-extrabold ${badge}`}>
                    {initials(winner.teamName)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <span className={`inline-flex min-h-6 items-center justify-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${badge}`}>
                    {winner.division} Track Winner
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold leading-tight text-ink">{winner.projectTitle}</h3>
                  <p className="mt-1 text-sm font-semibold text-ink-dim">{winner.teamName}</p>
                </div>
              </div>

              <p className="mt-5 min-h-14 text-sm leading-relaxed text-ink-dim">{winner.summary}</p>

              <ul aria-label="Technology stack" className="mt-4 flex min-h-8 flex-wrap content-start gap-2">
                {winner.stack.map((item) => <li key={item} className="rounded-full border border-line bg-surface-2/70 px-2.5 py-1 font-mono text-[10px] text-ink-dim">{item}</li>)}
              </ul>

              <div className="mt-5 border-t border-line-soft pt-4">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Team</h4>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-dim">
                  {winner.members.map((member) => (
                    <li key={member.name} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{member.name}</span>
                      {member.links?.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-ink underline-offset-4 hover:underline">{link.label}</a>)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-line-soft pt-5">
                {winner.repositoryHref ? (
                  <a href={winner.repositoryHref} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-pink-fill px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-pink-fill-hover">
                    <Code2 aria-hidden className="h-4 w-4" /> View Code <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                  </a>
                ) : <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-bold text-muted"><Code2 aria-hidden className="h-4 w-4" /> Code coming soon</span>}
                {winner.demoHref ? (
                  <a href={winner.demoHref} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-bold text-ink-dim transition-colors hover:border-pink/50 hover:text-pink-ink">
                    {winner.demoLabel ?? "Live Demo / Video"} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                  </a>
                ) : <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-bold text-muted">Demo coming soon</span>}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
