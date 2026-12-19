import type { PrimaryTemplate } from "@reactive-resume/schema/templates";
import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import { primaryTemplates, templateLayouts } from "@reactive-resume/schema/templates";
import { Icon } from "@reactive-resume/ui/components/icon";
import { cn } from "@reactive-resume/utils/style";
import { templates } from "@/dialogs/resume/template/data";
import { LandingBackground } from "@/features/homepage/background";
import { labelClass } from "@/features/homepage/ui";

const linkClass = "text-accent-text underline underline-offset-4 transition-colors hover:text-accent-hover";

export const TEMPLATE_SEO_META: Record<PrimaryTemplate, { bestFor: string; atsNote: string; keywords: string }> = {
	harvard: {
		bestFor: "Law, Finance, Management Consulting, Academia, and Executive roles",
		atsNote:
			"Classic single-column Ivy League hierarchy with 100% linear reading order for Workday, Taleo, and Greenhouse.",
		keywords: "Harvard resume template, Ivy League ATS resume, classic single-column resume PDF & Word",
	},
	silicon: {
		bestFor: "Software Engineers, Full-Stack Developers, Cloud/DevOps, and Data Scientists",
		atsNote:
			"Clean single-column tech format that highlights technical stacks, GitHub links, and quantified engineering metrics.",
		keywords: "tech resume template, software engineer ATS template, Silicon Valley resume PDF",
	},
	mckinsey: {
		bestFor: "Management Consultants, Strategy Analysts, Operations Leads, and MBA Graduates",
		atsNote:
			"Structured single-column layout emphasizing leadership impact, revenue metrics, and scannable bullet points.",
		keywords: "McKinsey resume template, consulting ATS resume, MBA resume template free",
	},
	stanford: {
		bestFor: "Engineering Leaders, VPs, Directors, Researchers, and Technical Executives",
		atsNote:
			"Balanced single-column executive typography engineered for clean ATS extraction and 6-second recruiter scans.",
		keywords: "Stanford resume template, executive ATS resume template, engineering CV free",
	},
	"wall-street": {
		bestFor: "Investment Banking, Private Equity, Hedge Funds, Corporate Finance, and Accounting",
		atsNote:
			"High-density single-column financial format built to fit deal sheets and quantitative achievements on one page.",
		keywords: "Wall Street resume template, investment banking ATS resume, finance resume PDF Word",
	},
	"jake-ats": {
		bestFor: "Computer Science Students, New Grads, Software Engineers, and Technical Internships",
		atsNote:
			"Inspired by the gold-standard Jake's Resume LaTeX layout — minimalist, zero clutter, maximum ATS parser reliability.",
		keywords: "Jake's resume template, Jake ATS resume, LaTeX style free resume PDF Word",
	},
	"linear-mono": {
		bestFor: "Systems Engineers, DevOps/SRE, Security Engineers, and Technical Product Managers",
		atsNote:
			"Developer-focused single-column design with crisp monospace accents and clean machine-readable text streams.",
		keywords: "developer ATS resume template, minimalist tech resume, monospace resume PDF",
	},
	"modern-split": {
		bestFor: "Product Managers, UX/Product Designers, Growth Leads, and Startup Operators",
		atsNote:
			"Balanced two-column layout with linear vector text order so skills and core experience stay visually distinct.",
		keywords: "two-column ATS resume template, modern split resume, product manager resume PDF",
	},
	"tokyo-compact": {
		bestFor: "Senior Engineers, Multi-Role Specialists, and Experienced Professionals fitting 1 page",
		atsNote:
			"Compact single-column density designed to showcase extensive career history without overflowing to page two.",
		keywords: "one-page compact resume template, dense ATS resume, senior engineer 1-page resume",
	},
	"corporate-split": {
		bestFor: "Corporate Managers, Healthcare Administrators, Operations, and Enterprise Sales",
		atsNote:
			"Polished two-column corporate layout separating certifications and core skills into a clean right-hand sidebar.",
		keywords: "corporate ATS resume template, professional two-column CV, business resume Word PDF",
	},
	"cambridge-cv": {
		bestFor: "Academic CVs, Medical/Clinical Roles, Scientific Research, and European/UK Applications",
		atsNote:
			"Comprehensive single-column curriculum vitae format built for multi-page publications, grants, and credentials.",
		keywords: "Cambridge CV template, free ATS CV template, academic curriculum vitae PDF Word",
	},
	"creative-studio": {
		bestFor: "Marketing Managers, Brand Strategists, Creative Directors, and Content Leads",
		atsNote:
			"Editorial two-column styling that stays text-based and vector-rendered instead of unparseable Canva graphics.",
		keywords: "creative ATS resume template, marketing resume template free, Canva ATS alternative",
	},
};

export function getTemplateDetailMeta(id: PrimaryTemplate) {
	const name = templates[id].name;
	const layout = templateLayouts[id];
	const seo = TEMPLATE_SEO_META[id];
	const layoutLabel = layout.columns === 1 ? "Single-Column" : "Two-Column";

	return {
		title: `${name} Free ATS Resume Template (PDF & Word DOCX) | DipperGo`,
		description: `Download the free ${name} ${layoutLabel} ATS resume & CV template. Best for ${seo.bestFor}. 100% free vector PDF & Word DOCX export with no paywall or watermark.`,
	};
}

type TemplateDetailPageProps = {
	templateId: PrimaryTemplate;
	signedIn?: boolean;
};

export function TemplateDetailPage({ templateId, signedIn = false }: TemplateDetailPageProps) {
	const { i18n } = useLingui();
	const template = templates[templateId];
	const layout = templateLayouts[templateId];
	const seo = TEMPLATE_SEO_META[templateId];
	const description = typeof template.description === "string" ? template.description : i18n._(template.description);
	const relatedTemplates = primaryTemplates.filter((id) => id !== templateId).slice(0, 4);

	const faqs = [
		{
			question: `Is the ${template.name} resume template free to download as PDF and Word?`,
			answer: `Yes. You can customize the ${template.name} template in DipperGo and export unlimited vector PDF and editable Microsoft Word (.docx) files 100% free with no paywalls or watermarks.`,
		},
		{
			question: `Will the ${template.name} template pass Workday, Greenhouse, and Taleo ATS?`,
			answer: `${seo.atsNote} You can also verify your exported PDF anytime using DipperGo's free in-browser ATS Resume Checker.`,
		},
		{
			question: `Can I import my existing PDF resume into the ${template.name} template?`,
			answer: `Yes. Upload your existing PDF or LinkedIn export in DipperGo, apply the ${template.name} layout in one click, and switch between all 12 templates without retyping.`,
		},
	];

	return (
		<div className="landing relative isolate overflow-x-clip bg-bg font-ui text-ink">
			<LandingBackground />
			<main id="main-content" className="relative mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8">
				<nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink-3">
					<Link to="/" className="hover:text-ink">
						{t`Home`}
					</Link>
					<span>/</span>
					<Link to="/resume-templates" className="hover:text-ink">
						{t`ATS Resume Templates`}
					</Link>
					<span>/</span>
					<span className="font-medium text-ink">{template.name}</span>
				</nav>

				<div className="grid items-start gap-12 lg:grid-cols-12">
					{/* Left: Large template preview */}
					<div className="lg:col-span-5">
						<div className="overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-xl">
							<img
								src={`/templates/jpg/${templateId}.jpg`}
								alt={`${template.name} ATS resume template full preview`}
								width={612}
								height={792}
								className="aspect-[612/792] w-full rounded-lg bg-paper object-cover object-top shadow-paper"
							/>
						</div>
					</div>

					{/* Right: Copy, specs, CTAs */}
					<div className="lg:col-span-7">
						<div className="inline-flex flex-wrap items-center gap-2">
							<span
								className={cn(
									labelClass,
									"rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-accent-text",
								)}
							>
								{layout.columns === 1 ? "Single-Column · 100% ATS-Safe" : "Two-Column · ATS-Tested Vector"}
							</span>
							<span className="font-martian rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-2">
								PDF &amp; Word DOCX · Free
							</span>
						</div>

						<h1 className="font-anybody mt-5 text-[clamp(34px,5vw,58px)] leading-[1.06] font-light tracking-[-.03em] text-balance text-ink">
							{template.name} Free ATS Resume &amp; CV Template
						</h1>

						<p className="mt-4 font-display text-lg leading-relaxed text-ink-2">{description}</p>

						<div className="mt-8 flex flex-wrap items-center gap-4">
							<Link
								to={signedIn ? "/dashboard" : "/auth/register"}
								search={signedIn ? undefined : { callbackURL: "/dashboard" }}
								className="inline-flex h-12 items-center gap-2 rounded-sm bg-accent px-6 font-ui text-sm font-semibold text-on-accent shadow-e2 transition-colors hover:bg-accent-hover"
							>
								<span>{t`Use ${template.name} Template Free`}</span>
								<Icon name="arrow-right" size={16} />
							</Link>
							<a
								href={`/templates/pdf/${templateId}.pdf`}
								download={`${template.name}-ATS-resume-template.pdf`}
								className="inline-flex h-12 items-center gap-2 rounded-sm border border-line-2 bg-raised px-5 font-ui text-sm font-semibold text-ink transition-colors hover:border-ink/20 hover:bg-hover"
							>
								<Icon name="download-simple" size={16} />
								<span>{t`Download Sample PDF`}</span>
							</a>
						</div>

						<div className="mt-8 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-line bg-surface p-4">
								<h2 className="font-martian text-xs font-semibold tracking-wider text-ink-3 uppercase">Best For</h2>
								<p className="mt-1.5 text-sm leading-relaxed text-ink-2">{seo.bestFor}</p>
							</div>
							<div className="rounded-xl border border-line bg-surface p-4">
								<h2 className="font-martian text-xs font-semibold tracking-wider text-ink-3 uppercase">
									ATS Compatibility
								</h2>
								<p className="mt-1.5 text-sm leading-relaxed text-ink-2">{seo.atsNote}</p>
							</div>
						</div>

						<div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-2">
							<Link to="/ats-checker" className={linkClass}>
								{t`Scan your existing PDF with our Free ATS Checker`}
							</Link>
							<Link to="/resume-keyword-scanner" className={linkClass}>
								{t`Match keywords to a job description`}
							</Link>
						</div>
					</div>
				</div>

				{/* FAQ */}
				<section aria-labelledby="template-detail-faq" className="mt-16 max-w-3xl border-t border-line pt-12">
					<h2 id="template-detail-faq" className="font-display text-2xl font-medium text-ink">
						Frequently asked questions about {template.name}
					</h2>
					<dl className="mt-6 grid gap-6">
						{faqs.map((faq) => (
							<div key={faq.question}>
								<dt className="font-medium text-ink">{faq.question}</dt>
								<dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{faq.answer}</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Related templates */}
				<section aria-labelledby="more-templates" className="mt-16 border-t border-line pt-12">
					<div className="flex items-center justify-between gap-4">
						<h2 id="more-templates" className="font-display text-2xl font-medium text-ink">
							More free ATS resume templates
						</h2>
						<Link to="/resume-templates" className={cn(linkClass, "text-sm font-semibold")}>
							{t`View all 12 templates`}
						</Link>
					</div>
					<div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{relatedTemplates.map((id) => (
							<Link
								key={id}
								to="/resume-templates/$templateId"
								params={{ templateId: id }}
								className="group rounded-xl border border-line bg-surface p-3 transition-all hover:-translate-y-0.5 hover:border-line-2 hover:shadow-md"
							>
								<img
									src={`/templates/thumb/${id}.webp`}
									alt={`${templates[id].name} ATS resume template`}
									loading="lazy"
									width={298}
									height={420}
									className="aspect-[298/420] w-full rounded bg-paper object-contain"
								/>
								<p className="mt-3 font-display text-base font-semibold text-ink group-hover:text-accent-text">
									{templates[id].name}
								</p>
								<p className="text-xs text-ink-3">
									{templateLayouts[id].columns === 1 ? "Single-column ATS" : "Two-column ATS"}
								</p>
							</Link>
						))}
					</div>
				</section>
			</main>
		</div>
	);
}
