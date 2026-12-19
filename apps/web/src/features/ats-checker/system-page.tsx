import type { AtsSystemGuide } from "./systems";
import { t } from "@lingui/core/macro";
import { Link } from "@tanstack/react-router";
import { Icon } from "@reactive-resume/ui/components/icon";
import { AtsChecker } from "./checker";
import { ATS_SYSTEMS } from "./systems";

type AtsSystemPageProps = {
	system: AtsSystemGuide;
	signedIn?: boolean;
};

export function AtsSystemPage({ system, signedIn = false }: AtsSystemPageProps) {
	const otherSystems = ATS_SYSTEMS.filter((item) => item.slug !== system.slug);

	return (
		<main id="main-content" className="min-h-svh bg-bg pt-20">
			<section className="mx-auto max-w-3xl px-6 pt-8 text-center">
				<nav aria-label="Breadcrumb" className="mb-4 flex items-center justify-center gap-2 text-xs text-ink-3">
					<Link to="/" className="hover:text-ink">
						{t`Home`}
					</Link>
					<span>/</span>
					<Link to="/ats-checker" className="hover:text-ink">
						{t`ATS Resume Checker`}
					</Link>
					<span>/</span>
					<span className="font-medium text-ink">{system.name}</span>
				</nav>

				<span className="font-martian inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
					<Icon name="shield-check" size={14} />
					<span>{system.name} ATS Compatibility Test · 100% Free</span>
				</span>

				<h1 className="font-anybody mt-4 text-[clamp(32px,5vw,52px)] leading-[1.06] font-light tracking-[-.03em] text-balance text-ink">
					{system.headline}
				</h1>
				<p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink-2">{system.intro}</p>
				<p className="mt-2 text-xs text-ink-3">
					<strong className="font-medium text-ink-2">Used by:</strong> {system.usedBy}
				</p>
			</section>

			<AtsChecker signedIn={signedIn} importPending={false} hideHeader />

			<section aria-labelledby="system-pitfalls" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="system-pitfalls" className="font-display text-2xl font-medium text-ink">
					Common {system.name} ATS parsing traps
				</h2>
				<div className="mt-5 grid gap-4 sm:grid-cols-2">
					{system.pitfalls.map((pitfall) => (
						<div key={pitfall.title} className="rounded-xl border border-line bg-surface p-4">
							<h3 className="font-medium text-ink">{pitfall.title}</h3>
							<p className="mt-1.5 text-sm leading-relaxed text-ink-2">{pitfall.detail}</p>
						</div>
					))}
				</div>
			</section>

			<section aria-labelledby="system-checklist" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="system-checklist" className="font-display text-2xl font-medium text-ink">
					{system.name} resume formatting checklist
				</h2>
				<ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-2">
					{system.checklist.map((item) => (
						<li key={item} className="flex items-start gap-2.5">
							<Icon name="check-circle" size={18} className="mt-0.5 shrink-0 text-accent" filled />
							<span>{item}</span>
						</li>
					))}
				</ul>
			</section>

			<section aria-labelledby="system-faq" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="system-faq" className="font-display text-2xl font-medium text-ink">
					{system.name} ATS frequently asked questions
				</h2>
				<dl className="mt-6 grid gap-6">
					{system.faqs.map((faq) => (
						<div key={faq.question}>
							<dt className="font-medium text-ink">{faq.question}</dt>
							<dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{faq.answer}</dd>
						</div>
					))}
				</dl>
			</section>

			<section aria-labelledby="other-ats-systems" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="other-ats-systems" className="font-display text-lg font-medium text-ink">
					Check other ATS platforms
				</h2>
				<div className="mt-4 flex flex-wrap gap-2.5">
					{otherSystems.map((other) => (
						<Link
							key={other.slug}
							to="/ats-checker/$system"
							params={{ system: other.slug }}
							className="rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent-text"
						>
							{other.name} ATS Checker →
						</Link>
					))}
				</div>
				<div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
					<Link to="/resume-templates" className="text-accent-text underline underline-offset-4">
						{t`Browse 12 free ATS resume templates`}
					</Link>
					<Link to="/resume-keyword-scanner" className="text-accent-text underline underline-offset-4">
						{t`Free Resume Keyword Scanner`}
					</Link>
				</div>
			</section>
		</main>
	);
}
