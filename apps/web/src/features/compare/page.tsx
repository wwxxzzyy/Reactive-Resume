import type { CompetitorComparison } from "./data";
import { Link } from "@tanstack/react-router";
import { Badge } from "@reactive-resume/ui/components/badge";
import { Button } from "@reactive-resume/ui/components/button";
import { Icon } from "@reactive-resume/ui/components/icon";
import { cn } from "@reactive-resume/utils/style";
import { COMPETITOR_COMPARISONS } from "./data";
import { LandingBackground } from "@/features/homepage/background";
import { CtaLink, Doodle } from "@/features/homepage/ui";

type CompetitorComparisonPageProps = {
	comparison: CompetitorComparison;
};

const linkClass = "text-accent-text underline underline-offset-4 transition-colors hover:text-accent-hover";

export function CompetitorComparisonPage({ comparison }: CompetitorComparisonPageProps) {
	return (
		<div className="landing relative isolate overflow-x-clip bg-bg font-ui text-ink">
			<LandingBackground />

			<main id="main-content" className="relative px-5 pt-28 pb-20 sm:px-8">
				<div className="relative mx-auto max-w-5xl">
					<Doodle
						name="curve"
						wipe="1"
						sizes="(min-width: 900px) 14vw, 1px"
						className="end-0 top-4 w-[clamp(140px,14vw,220px)] rotate-[8deg] max-[900px]:hidden"
					/>

					{/* Breadcrumb */}
					<nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink-3">
						<Link to="/" className="hover:text-ink">
							Home
						</Link>
						<span>/</span>
						<span className="text-ink-2">DipperGo vs. {comparison.name}</span>
					</nav>

					{/* Hero */}
					<div className="max-w-3xl">
						<div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-text">
							<Icon name="shield-check" size={14} />
							<span>Zero Paywall · No Auto-Renewing Trials</span>
						</div>

						<h1 className="font-anybody mt-4 text-[clamp(34px,5vw,64px)] leading-[1.06] font-light tracking-[-.03em] text-balance">
							{comparison.headline}
						</h1>

						<p className="mt-5 font-display text-[clamp(17px,1.4vw,20px)] leading-relaxed text-pretty text-ink-2">
							{comparison.verdict}
						</p>

						<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
							<CtaLink size="hero" />
							<Link to="/ats-checker" className={cn(linkClass, "inline-flex min-h-11 items-center")}>
								Test your resume in the free ATS Checker →
							</Link>
						</div>
					</div>

					{/* Quick Pricing Contrast Cards */}
					<div className="mt-12 grid gap-5 sm:grid-cols-2">
						<div className="rounded-2xl border border-accent/40 bg-accent/5 p-6 shadow-xs">
							<div className="flex items-center justify-between">
								<span className="font-display text-lg font-bold text-ink">DipperGo</span>
								<Badge variant="neutral" className="bg-accent/15 text-accent-text">
									$0 Core Forever
								</Badge>
							</div>
							<p className="mt-2 text-sm text-ink-2">
								Unlimited vector PDF &amp; Word DOCX downloads, all 12 ATS templates, in-browser ATS scanner, cover
								letters, and job tracker — zero credit card required. Optional pay-as-you-go AI tailoring starts at
								$4.99.
							</p>
						</div>

						<div className="rounded-2xl border border-line bg-surface p-6">
							<div className="flex items-center justify-between">
								<span className="font-display text-lg font-bold text-ink">{comparison.name}</span>
								<Badge variant="outline">{comparison.competitorPricing}</Badge>
							</div>
							<p className="mt-2 text-sm text-ink-2">{comparison.competitorCatch}</p>
						</div>
					</div>

					{/* Feature Comparison Table */}
					<section aria-labelledby="compare-table-heading" className="mt-14">
						<h2 id="compare-table-heading" className="font-anybody text-2xl font-semibold tracking-tight sm:text-3xl">
							Feature-by-feature comparison: DipperGo vs. {comparison.name}
						</h2>

						<div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface p-4 sm:p-6">
							<table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
								<thead>
									<tr className="border-b border-line text-ink-3">
										<th scope="col" className="py-3 pr-4 font-semibold">
											Feature
										</th>
										<th scope="col" className="rounded-t-lg bg-accent/10 px-4 py-3 font-bold text-accent-text">
											DipperGo
										</th>
										<th scope="col" className="px-4 py-3 font-semibold">
											{comparison.name}
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-line/60">
									{comparison.rows.map((row) => (
										<tr key={row.feature} className="hover:bg-hover/40">
											<th scope="row" className="py-3.5 pr-4 font-medium text-ink">
												{row.feature}
											</th>
											<td className="bg-accent/5 px-4 py-3.5 font-semibold text-accent-text">{row.dippergo}</td>
											<td className="px-4 py-3.5 text-ink-2">{row.competitor}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					{/* FAQ */}
					<section aria-labelledby="compare-faq-heading" className="mt-14">
						<h2 id="compare-faq-heading" className="font-anybody text-2xl font-semibold tracking-tight sm:text-3xl">
							Frequently asked questions
						</h2>
						<div className="mt-6 grid gap-4 sm:grid-cols-2">
							{comparison.faqs.map((faq) => (
								<div key={faq.question} className="rounded-xl border border-line bg-surface p-5">
									<h3 className="text-sm font-semibold text-ink">{faq.question}</h3>
									<p className="mt-2 text-xs leading-relaxed text-ink-2">{faq.answer}</p>
								</div>
							))}
						</div>
					</section>

					{/* Other comparisons */}
					<section aria-labelledby="other-comparisons" className="mt-14 border-t border-line pt-10">
						<h2 id="other-comparisons" className="text-sm font-semibold text-ink-3 uppercase">
							More resume builder comparisons
						</h2>
						<div className="mt-4 flex flex-wrap gap-3">
							{COMPETITOR_COMPARISONS.filter((c) => c.slug !== comparison.slug).map((other) => (
								<Button
									key={other.slug}
									variant="secondary"
									size="sm"
									nativeButton={false}
									render={<Link to="/vs/$competitor" params={{ competitor: other.slug }} />}
								>
									DipperGo vs. {other.name}
								</Button>
							))}
							<Button variant="secondary" size="sm" nativeButton={false} render={<Link to="/resume-examples" />}>
								Browse ATS Resume Examples
							</Button>
							<Button variant="secondary" size="sm" nativeButton={false} render={<Link to="/resume-templates" />}>
								Browse 12 ATS Templates
							</Button>
						</div>
					</section>
				</div>
			</main>
		</div>
	);
}
