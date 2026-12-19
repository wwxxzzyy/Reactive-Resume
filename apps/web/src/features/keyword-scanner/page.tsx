import { t } from "@lingui/core/macro";
import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { matchJobDescription } from "@reactive-resume/resume/ats-pdf";
import { Button } from "@reactive-resume/ui/components/button";
import { Icon } from "@reactive-resume/ui/components/icon";
import { Textarea } from "@reactive-resume/ui/components/textarea";
import { LandingBackground } from "@/features/homepage/background";

const SAMPLE_RESUME = `Senior Software Engineer
Skills: TypeScript, React, Node.js, PostgreSQL, Docker, AWS, REST APIs, CI/CD, Git, Agile
Experience:
- Built scalable web applications in TypeScript and React serving 200k+ monthly users.
- Designed PostgreSQL schemas and Node.js microservices deployed on AWS with Docker.
- Improved CI/CD pipeline speed by 40% and led code reviews across a 6-person team.`;

const SAMPLE_JD = `Requirements:
- 5+ years of experience with TypeScript, React, and Node.js
- Strong experience with PostgreSQL, Redis, and GraphQL APIs
- Production experience with Docker, Kubernetes, AWS, and Terraform
- Experience designing distributed systems, observability, and CI/CD pipelines`;

const keywordFaqs = [
	{
		question: "Is this resume keyword scanner free with no scan limits?",
		answer:
			"Yes. Unlike Jobscan or other paid keyword tools that cap free scans, DipperGo lets you compare unlimited resumes and job descriptions 100% free with no account or credit card required.",
	},
	{
		question: "Does DipperGo upload or store my resume text?",
		answer:
			"No. Keyword extraction, stemming, and alias matching run 100% client-side in your browser. Your resume and job description never leave your device.",
	},
	{
		question: "What keyword match score should I aim for?",
		answer:
			"Aim for 70%–85% coverage of the core skills and tools listed in the job requirements. Add missing terms naturally into your experience bullets and skills section — avoid keyword stuffing.",
	},
] as const;

export const getKeywordScannerMeta = () => ({
	title: "Free Resume Keyword Scanner & Job Description Matcher (No Login) | DipperGo",
	description:
		"Free online resume keyword scanner. Paste your resume and job description to see your instant ATS keyword match score and missing skills — 100% private, zero uploads, no paywall.",
});

export function KeywordScannerPage() {
	const [resumeText, setResumeText] = useState("");
	const [jobDescription, setJobDescription] = useState("");
	const [copied, setCopied] = useState(false);

	const report = useMemo(() => {
		if (!resumeText.trim() || !jobDescription.trim()) return null;
		return matchJobDescription({ jobDescription, resumeText });
	}, [jobDescription, resumeText]);

	const matchPercent = report ? Math.round(report.weightedCoverage * 100) : null;

	const handleCopyMissing = async () => {
		if (!report || report.missingTerms.length === 0) return;
		try {
			await navigator.clipboard.writeText(report.missingTerms.join(", "));
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			// Ignore clipboard errors in restricted environments
		}
	};

	return (
		<div className="landing relative isolate overflow-x-clip bg-bg font-ui text-ink">
			<LandingBackground />
			<main id="main-content" className="relative mx-auto max-w-5xl px-5 pt-28 pb-20 sm:px-8">
				<div className="mx-auto max-w-3xl text-center">
					<span className="font-martian inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
						<Icon name="sparkle" size={14} />
						<span>Free Jobscan Alternative · Runs 100% In Browser</span>
					</span>
					<h1 className="font-anybody mt-4 text-[clamp(32px,5vw,56px)] leading-[1.06] font-light tracking-[-.03em] text-balance text-ink">
						Free Resume Keyword Scanner &amp; JD Matcher
					</h1>
					<p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink-2">
						Paste your resume and target job description to instantly see your weighted ATS keyword match score, matched
						skills, and missing keywords. Zero uploads, no account required.
					</p>
					<div className="mt-5 flex flex-wrap items-center justify-center gap-3">
						<Button
							type="button"
							variant="secondary"
							size="sm"
							onClick={() => {
								setResumeText(SAMPLE_RESUME);
								setJobDescription(SAMPLE_JD);
							}}
						>
							{t`Try with sample resume & job description`}
						</Button>
						{(resumeText || jobDescription) && (
							<Button
								type="button"
								variant="ghost"
								size="sm"
								onClick={() => {
									setResumeText("");
									setJobDescription("");
								}}
							>
								{t`Clear`}
							</Button>
						)}
					</div>
				</div>

				{/* Side-by-side inputs */}
				<div className="mt-10 grid gap-6 md:grid-cols-2">
					<div className="flex flex-col gap-2">
						<label htmlFor="scanner-resume" className="text-sm font-semibold text-ink">
							{t`1. Paste your resume text`}
						</label>
						<Textarea
							id="scanner-resume"
							rows={11}
							value={resumeText}
							onChange={(event) => setResumeText(event.target.value)}
							placeholder={t`Paste your resume summary, experience bullets, and skills here…`}
							className="min-h-[260px] bg-surface text-sm"
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="scanner-jd" className="text-sm font-semibold text-ink">
							{t`2. Paste the target job description`}
						</label>
						<Textarea
							id="scanner-jd"
							rows={11}
							value={jobDescription}
							onChange={(event) => setJobDescription(event.target.value)}
							placeholder={t`Paste the job posting requirements, qualifications, and responsibilities here…`}
							className="min-h-[260px] bg-surface text-sm"
						/>
					</div>
				</div>

				{/* Live results */}
				{report && matchPercent !== null && (
					<section aria-live="polite" className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
						<div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-center">
							<div>
								<p className="font-martian text-xs font-semibold tracking-wider text-ink-3 uppercase">
									Weighted ATS Keyword Match
								</p>
								<div className="mt-1 flex items-baseline gap-3">
									<span className="font-anybody text-4xl font-semibold text-accent-text">{matchPercent}%</span>
									<span className="text-sm text-ink-2">
										{report.matchedCount} of {report.totalTerms} key job terms matched
									</span>
								</div>
							</div>
							<div className="flex flex-wrap gap-2">
								{report.missingTerms.length > 0 && (
									<Button type="button" variant="secondary" size="sm" onClick={() => void handleCopyMissing()}>
										<Icon name="copy" size={14} />
										<span>{copied ? t`Copied missing keywords` : t`Copy missing keywords`}</span>
									</Button>
								)}
								<Link
									to="/ats-checker"
									className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-accent px-4 text-xs font-semibold text-on-accent hover:bg-accent-hover"
								>
									<span>{t`Scan PDF formatting too →`}</span>
								</Link>
							</div>
						</div>

						<div className="mt-6 grid gap-6 md:grid-cols-2">
							<div>
								<h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
									<Icon name="warning-circle" size={16} className="text-amber-500" />
									<span>Missing Keywords ({report.missingTerms.length})</span>
								</h2>
								{report.missingTerms.length > 0 ? (
									<div className="mt-3 flex flex-wrap gap-2">
										{report.missingTerms.map((term) => (
											<span
												key={term}
												className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300"
											>
												+ {term}
											</span>
										))}
									</div>
								) : (
									<p className="mt-2 text-sm text-ink-2">
										Great job — all extracted job description terms are covered.
									</p>
								)}
							</div>

							<div>
								<h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
									<Icon name="check-circle" size={16} className="text-emerald-600 dark:text-emerald-400" filled />
									<span>Matched Keywords ({report.matchedTerms.length})</span>
								</h2>
								{report.matchedTerms.length > 0 ? (
									<div className="mt-3 flex flex-wrap gap-2">
										{report.matchedTerms.map((term) => (
											<span
												key={term}
												className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
											>
												✓ {term}
											</span>
										))}
									</div>
								) : (
									<p className="mt-2 text-sm text-ink-2">No overlapping keywords detected yet.</p>
								)}
							</div>
						</div>

						{report.stuffedTerms.length > 0 && (
							<div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200">
								<strong>Possible keyword stuffing detected:</strong> {report.stuffedTerms.join(", ")}. Keep repetitions
								natural in context.
							</div>
						)}
					</section>
				)}

				{/* FAQ */}
				<section aria-labelledby="keyword-faq" className="mx-auto mt-16 max-w-3xl border-t border-line pt-12">
					<h2 id="keyword-faq" className="font-display text-2xl font-medium text-ink">
						{t`Frequently asked questions`}
					</h2>
					<dl className="mt-6 grid gap-6">
						{keywordFaqs.map((faq) => (
							<div key={faq.question}>
								<dt className="font-medium text-ink">{faq.question}</dt>
								<dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{faq.answer}</dd>
							</div>
						))}
					</dl>
				</section>

				<nav
					aria-label={t`Related ATS tools`}
					className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-line pt-8 text-sm text-ink-2"
				>
					<Link to="/ats-checker" className="text-accent-text underline underline-offset-4">
						{t`Free PDF ATS Resume Checker`}
					</Link>
					<Link to="/resume-templates" className="text-accent-text underline underline-offset-4">
						{t`12 Free ATS Resume Templates`}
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
		</div>
	);
}
