import { Badge } from "@/components/ui/badge";
import type { PortfolioData } from "@/content/schema";
import { ArrowUpRight } from "lucide-react";

type Props = Pick<PortfolioData, "featuredCase" | "relatedCase" | "labels">;

export default function CaseStudiesSection({ featuredCase, relatedCase, labels }: Props) {
  const relatedCaseTitleId = `${relatedCase.id}-title`;

  return (
    <section id="projects" aria-labelledby="case-studies-title" className="scroll-mt-24 space-y-6 sm:space-y-8">
      <h2 id="case-studies-title" className="text-2xl font-semibold sm:text-3xl">{labels.cases}</h2>
      <div className="space-y-4">
        <article id={featuredCase.id} className="scroll-mt-24 rounded-xl border bg-card p-5 sm:p-8">
          <p className="text-sm text-muted-foreground">{featuredCase.context}</p>
          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{featuredCase.title}</h3>
          <dl className="mt-6 grid gap-5 md:grid-cols-2 md:gap-x-8">
            {([
              [labels.role, featuredCase.role],
              [labels.problem, featuredCase.problem],
              [labels.decision, featuredCase.decision],
              [labels.outcome, featuredCase.outcome],
            ] as const).map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {featuredCase.technologies.map((technology) => <Badge key={technology} variant="outline">{technology}</Badge>)}
          </div>
          {featuredCase.article ? (
            <a href={featuredCase.article.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-medium underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {featuredCase.article.label}<ArrowUpRight className="size-4 shrink-0" aria-hidden />
            </a>
          ) : null}
        </article>

        <article id={relatedCase.id} className="scroll-mt-24">
          <a
            href={relatedCase.href}
            hrefLang="ko"
            aria-labelledby={relatedCaseTitleId}
            className="group flex items-start justify-between gap-4 rounded-xl border p-5 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-8"
          >
            <div>
              <h3 id={relatedCaseTitleId} className="font-semibold underline-offset-4 group-hover:underline group-focus-visible:underline">
                {relatedCase.label}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{relatedCase.description}</p>
            </div>
            <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden />
          </a>
        </article>
      </div>
      <a
        href="https://blog.youngwon.me/posts/"
        className="inline-flex items-center gap-2 rounded-sm text-sm font-medium underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {labels.blog}<ArrowUpRight className="size-4" aria-hidden />
      </a>
    </section>
  );
}
