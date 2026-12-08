/**
 * Opening section of the page.
 */

import type { Stat } from "@/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StatCard } from "@/components/cards/StatCard";

/**
 * Headline, introduction, the two main buttons and the stat grid.
 * The section's id "top" is where the logo link jumps to.
 * @param stats - Figures for the stat grid.
 */
export function Hero({ stats }: { stats: Stat[] }) {
  return (
    <section id="top" className="bg-ink text-paper">
      <Container className="flex flex-wrap items-end gap-10 pb-16 pt-12 md:gap-12 md:pb-24 md:pt-[72px]">
        <div className="min-w-0 flex-[999_1_560px]">
          <Eyebrow className="mb-5">Sporting event organiser</Eyebrow>
          <h1 className="font-display text-[clamp(44px,8vw,104px)] font-black uppercase leading-[0.95] tracking-[-0.02em]">
            Events that move people.
          </h1>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-on-dark-muted md:mt-7 md:text-[19px]">
            From community fun runs to multi-day tournaments, Go Better Sports plans, runs and wraps
            up sporting events, so you can focus on the people taking part.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 md:mt-9 md:gap-3.5">
            <ButtonLink href="#work" size="lg" className="flex-1 justify-center sm:flex-none">
              See our work
            </ButtonLink>
            <ButtonLink href="#contact" size="lg" variant="outline" className="flex-1 justify-center font-semibold sm:flex-none">
              Get a quote
            </ButtonLink>
          </div>
        </div>

        <div className="grid flex-[1_1_280px] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
