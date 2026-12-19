import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Link } from "@tanstack/react-router";
import { primaryTemplates, templateLayouts } from "@reactive-resume/schema/templates";
import { cn } from "@reactive-resume/utils/style";
import { templates } from "@/dialogs/resume/template/data";
import { LandingBackground } from "@/features/homepage/background";
import { CtaLink, Doodle, labelClass } from "@/features/homepage/ui";

const linkClass = "text-accent-text underline underline-offset-4 transition-colors hover:text-accent-hover";

const templateFaqs = [
	{
		question: "Are all 12 resume templates free to download?",
		answer:
			"Yes. All 12 recruiter-approved templates include unlimited vector PDF and Microsoft Word (DOCX) downloads with no paywalls or watermarks.",
	},
	{
		question: "What makes a resume template ATS-friendly?",
		answer:
			"ATS-friendly templates use linear reading flow, standard heading tags (Experience, Education, Skills), machine-readable vector fonts, and avoid complex nested tables or graphics that confuse parsing software.",
	},
	{
		question: "Can I switch templates without retyping my resume?",
		answer:
			"Yes. DipperGo decouples your resume content from its design layout. You can switch between any of the 12 templates instantly with one click.",
	},
] as const;

type TemplateGalleryProps = {
	signedIn?: boolean;
};

/** The template gallery, on the homepage's desk: its grain and window light, paper shadows, type and French curve. */
export function TemplateGallery({ signedIn = false }: TemplateGalleryProps) {
	const { i18n } = useLingui();
	const count = i18n.number(primaryTemplates.length);

	return (
		<div className="landing relative isolate overflow-x-clip bg-bg font-ui text-ink">
			<LandingBackground />
			<main id="main-content" className="relative px-5 pt-28 pb-16 sm:px-8">
				<div className="relative mx-auto max-w-6xl">
					<Doodle
						name="curve"
						wipe="1"
						sizes="(min-width: 900px) 14vw, 1px"
						className="end-0 top-4 w-[clamp(140px,14vw,220px)] rotate-[8deg] max-[900px]:hidden"
					/>

					<div className="relative max-w-3xl">
						<h1 className="font-anybody text-[clamp(40px,6vw,80px)] leading-[1.02] font-light tracking-[-.03em] text-balance">
							{t`${count} free ATS resume & CV templates. Find your fit.`}
						</h1>
						<p className="mt-6 max-w-2xl font-display text-[clamp(17px,1.4vw,21px)] leading-normal text-pretty text-ink-2">
							{t`Compare recruiter-approved ATS resume and CV layouts before you sign up. Every template is 100% free to customize, with vector PDF and Word DOCX downloads and no watermark.`}
						</p>

						<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
							<CtaLink size="hero" />
							<a href="#layout-advice" className={cn(linkClass, "inline-flex min-h-11 items-center")}>
								{t`How to choose a template`}
							</a>
						</div>
						<p className="mt-3 text-sm text-ink-3">
							{t`Create a free account, then choose your template in Design. Switch layouts anytime without rewriting your content.`}
						</p>

						<section aria-labelledby="layout-advice" className="mt-10 max-w-2xl">
							<h2 id="layout-advice" className={cn(labelClass, "text-ink-3")}>
								{t`One column or two?`}
							</h2>
							<p className="mt-2 font-display text-[clamp(17px,1.4vw,21px)] leading-normal text-pretty text-ink-2">
								{t`One-column templates give hiring software a simple top-to-bottom reading order. Two-column templates put supporting details in a sidebar and leave more room for visual hierarchy. Choose for your content, then check the exported PDF.`}
							</p>
							<p className="mt-2 text-sm text-ink-3">
								<Link to="/ats-checker" className={linkClass}>
									{t`Check your resume’s ATS readability`}
								</Link>{" "}
								{t`Readability does not guarantee an interview or a particular ATS result.`}
							</p>
						</section>
					</div>

					<div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
						{primaryTemplates.map((id, index) => {
							const template = templates[id];
							const name = template.name;
							const layout = templateLayouts[id];
							return (
								<article key={id} id={id} className="scroll-mt-24">
									<Link
										to="/resume-templates/$templateId"
										params={{ templateId: id }}
										aria-label={t`View ${name} ATS resume template details`}
										className="mx-auto block w-full max-w-74.5 rounded-sm focus-visible:outline-offset-4"
									>
										<img
											src={`/templates/thumb/${id}.webp`}
											srcSet={`/templates/thumb/${id}-small.webp 300w, /templates/thumb/${id}.webp 596w`}
											sizes="298px"
											alt={t`${name} resume template preview`}
											width={298}
											height={420}
											// The first row is on the first screen, and the first preview is its largest paint.
											loading={index < 3 ? "eager" : "lazy"}
											fetchPriority={index === 0 ? "high" : "auto"}
											decoding="async"
											className="aspect-[298/420] w-full rounded-sm bg-paper object-contain shadow-paper transition-transform duration-300 hover:-translate-y-0.5 dark:brightness-[.93]"
										/>
									</Link>
									<h2 className="font-anybody mt-6 text-[32px] leading-tight font-light tracking-[-.02em]">
										<Link
											to="/resume-templates/$templateId"
											params={{ templateId: id }}
											className="transition-colors hover:text-accent-text"
										>
											{name}
										</Link>
									</h2>
									<p className={cn(labelClass, "mt-1 text-ink-3")}>
										{layout.columns === 1 ? t`One column` : t`Two columns`}
									</p>
									<p className="mt-3 font-display text-[17px] leading-[1.45] text-pretty text-ink-2">
										{typeof template.description === "string" ? template.description : i18n._(template.description)}
									</p>
									<div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
										<Link
											to={signedIn ? "/dashboard" : "/auth/register"}
											search={signedIn ? undefined : { callbackURL: "/dashboard" }}
											className="inline-flex h-10 items-center rounded-sm bg-accent px-4 font-ui text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
										>
											{t`Use this template`}
										</Link>
										<a
											href={`/templates/pdf/${id}.pdf`}
											download={`${name}-resume-example.pdf`}
											className={cn(linkClass, "inline-flex min-h-10 items-center text-sm font-semibold")}
											aria-label={t`Download ${name} sample PDF`}
										>
											{t`Download sample PDF`}
										</a>
									</div>
								</article>
							);
						})}
					</div>

					<section
						className="mt-20 flex flex-col items-start gap-5 border-t border-line pt-10"
						aria-labelledby="make-it-yours"
					>
						<h2
							id="make-it-yours"
							className="font-anybody text-[clamp(36px,4vw,56px)] leading-[1.02] font-light tracking-[-.03em] text-balance"
						>
							{t`Make it yours, then take it with you.`}
						</h2>
						<p className="max-w-[34em] font-display text-[clamp(17px,1.4vw,21px)] leading-normal text-pretty text-ink-2">
							{t`Adjust fonts, colors, spacing and sections in the resume builder. Export your finished resume to PDF or Word, or share a link. The PDFs above are examples to help you compare designs.`}
						</p>
						<CtaLink size="closing" />
					</section>

					<section aria-labelledby="templates-faq" className="mt-16 max-w-3xl border-t border-line pt-10">
						<h2 id="templates-faq" className="font-display text-2xl font-medium text-ink">
							{t`Frequently asked questions`}
						</h2>
						<dl className="mt-6 grid gap-6">
							{templateFaqs.map((faq) => (
								<div key={faq.question}>
									<dt className="font-medium text-ink">{faq.question}</dt>
									<dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{faq.answer}</dd>
								</div>
							))}
						</dl>
						<div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
							<Link to="/ats-checker" className={linkClass}>
								{t`Scan your resume with our free ATS checker`}
							</Link>
							<Link to="/resume-examples" className={linkClass}>
								{t`Browse ATS resume examples by job role`}
							</Link>
						</div>
					</section>
				</div>
			</main>
		</div>
	);
}
