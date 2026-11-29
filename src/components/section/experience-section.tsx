import type { PortfolioData } from "@/content/schema";

type Props = Pick<PortfolioData, "experience"> & {
  title: string;
  strengthLabel: string;
};

export default function ExperienceSection({ experience, title, strengthLabel }: Props) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 space-y-6 sm:space-y-8">
      <h2 id="experience-title" className="text-2xl font-semibold sm:text-3xl">{title}</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {experience.map((item) => (
          <article key={item.company} className="flex flex-col gap-4 rounded-xl border bg-card p-5 sm:p-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
            <header className="space-y-1">
              <h3 className="text-lg font-semibold">{item.company}</h3>
              <p className="text-sm font-medium">{item.role}</p>
              <p className="text-sm tabular-nums text-muted-foreground">{item.period}</p>
            </header>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <div className="space-y-1 border-t pt-4">
              <p className="text-sm font-semibold">{strengthLabel}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.strength}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
