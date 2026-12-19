import { t } from "@lingui/core/macro";
import { Link } from "@tanstack/react-router";
import { AtsChecker } from "./checker";
import { ATS_SYSTEMS } from "./systems";

type AtsCheckerPageProps = { signedIn: boolean; importPending: boolean };

const atsCheckerFaqs = [
	{
		question: "Is this ATS resume checker free with no paywall?",
		answer:
			"Yes. The ATS resume checker is 100% free. No account, subscription, or credit card is required to upload and test your resume.",
	},
	{
		question: "Does my resume PDF get uploaded to a remote server?",
		answer:
			"No. The scanner runs entirely in your browser using client-side WebAssembly and PDF.js. Your resume text and personal information never leave your device.",
	},
	{
		question: "What ATS algorithms does this scanner test against?",
		answer:
			"It tests text parsing, font encoding, heading hierarchy, and keyword density against the requirements of leading Applicant Tracking Systems including Workday, Taleo, Greenhouse, Lever, and iCIMS.",
	},
	{
		question: "How can I improve a low ATS resume score?",
		answer:
			"Use a clean single-column or tested dual-column template, replace embedded graphic skill bars with text, format dates consistently, and naturally incorporate target keywords from the job description.",
	},
] as const;

/**
 * The /ats-checker page, which the build also prerenders (features/homepage/prerender.tsx). The checker's first screen
 * is light, and PDF.js and the analysis engine load only once a file is chosen, so it renders without a loading state.
 */
export function AtsCheckerPage({ signedIn, importPending }: AtsCheckerPageProps) {
	return (
		// The marketing header is fixed and 65px tall, so the page makes room for it.
		<main id="main-content" className="min-h-svh bg-bg pt-20">
			<AtsChecker signedIn={signedIn} importPending={importPending} />

			<section aria-labelledby="ats-what-it-checks" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="ats-what-it-checks" className="font-display text-2xl font-medium text-ink">
					{t`What this free ATS resume scanner checks`}
				</h2>
				<ul className="mt-4 grid gap-3 text-sm leading-relaxed text-ink-2 sm:grid-cols-2">
					<li className="rounded-lg border border-line bg-surface p-4">
						<strong className="block font-medium text-ink">{t`Text extraction & reading order`}</strong>
						{t`Verifies that Workday, Greenhouse, Lever, and Taleo read your sections in linear order without scrambled columns.`}
					</li>
					<li className="rounded-lg border border-line bg-surface p-4">
						<strong className="block font-medium text-ink">{t`Contact info & standard headings`}</strong>
						{t`Checks that your email, phone, and standard Experience, Education, and Skills headings parse cleanly.`}
					</li>
					<li className="rounded-lg border border-line bg-surface p-4">
						<strong className="block font-medium text-ink">{t`Font encoding & layout traps`}</strong>
						{t`Flags image-only PDFs, broken ligatures, text boxes, and graphic skill bars that drop words in ATS parsers.`}
					</li>
					<li className="rounded-lg border border-line bg-surface p-4">
						<strong className="block font-medium text-ink">{t`Job description keyword match`}</strong>
						{t`Paste any job posting to compare required skills and spot missing ATS keywords before you apply.`}
					</li>
				</ul>
			</section>

			<section aria-labelledby="ats-systems-directory" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="ats-systems-directory" className="font-display text-2xl font-medium text-ink">
					{t`Test your resume for a specific ATS platform`}
				</h2>
				<p className="mt-2 text-sm text-ink-2">
					{t`Each enterprise hiring system parses columns, dates, and keywords differently. Pick your target portal:`}
				</p>
				<div className="mt-4 flex flex-wrap gap-2.5">
					{ATS_SYSTEMS.map((system) => (
						<Link
							key={system.slug}
							to="/ats-checker/$system"
							params={{ system: system.slug }}
							className="rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent-text"
						>
							{system.name} ATS Checker →
						</Link>
					))}
				</div>
			</section>

			<section aria-labelledby="ats-faq" className="mx-auto max-w-3xl border-t border-line px-6 py-12">
				<h2 id="ats-faq" className="font-display text-2xl font-medium text-ink">
					{t`Frequently asked questions`}
				</h2>
				<dl className="mt-6 grid gap-6">
					{atsCheckerFaqs.map((faq) => (
						<div key={faq.question}>
							<dt className="font-medium text-ink">{faq.question}</dt>
							<dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{faq.answer}</dd>
						</div>
					))}
				</dl>
			</section>

			<nav
				aria-label={t`Related resume tools`}
				className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 pb-14 text-sm text-ink-2"
			>
				<Link to="/resume-keyword-scanner" className="text-accent-text underline underline-offset-4">
					{t`Free Resume Keyword Scanner`}
				</Link>
				<Link to="/resume-templates" className="text-accent-text underline underline-offset-4">
					{t`Browse free ATS resume templates`}
				</Link>
				<Link to="/resume-examples" className="text-accent-text underline underline-offset-4">
					{t`Explore ATS resume examples by role`}
				</Link>
				<Link
					to="/vs/$competitor"
					params={{ competitor: "jobscan" }}
					className="text-accent-text underline underline-offset-4"
				>
					{t`Compare DipperGo vs. Jobscan`}
				</Link>
			</nav>
		</main>
	);
}
