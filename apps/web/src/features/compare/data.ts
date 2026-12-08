export type CompetitorComparison = {
	slug: "zety" | "resume-io" | "novoresume" | "jobscan";
	name: string;
	headline: string;
	metaTitle: string;
	metaDescription: string;
	verdict: string;
	competitorPricing: string;
	competitorCatch: string;
	rows: { feature: string; dippergo: string; competitor: string }[];
	faqs: { question: string; answer: string }[];
};

export const COMPETITOR_COMPARISONS: CompetitorComparison[] = [
	{
		slug: "zety",
		name: "Zety",
		headline: "Free Alternative to Zety (No Paywall, No Subscription)",
		metaTitle: "DipperGo vs. Zety: Free Resume Builder Alternative (No Paywall) | DipperGo",
		metaDescription:
			"Tired of Zety charging $2.70–$24.99 after you finish writing? Switch to DipperGo for unlimited free vector PDF & Word DOCX downloads, 12 ATS templates, and a free ATS scanner.",
		verdict:
			"Zety lets you build a resume for free, then locks PDF and Word downloads behind a recurring trial subscription ($2.70 for 14 days, auto-renewing at $23.70/month). DipperGo gives you all 12 ATS templates, unlimited vector PDF & Word DOCX downloads, and an in-browser ATS checker 100% free with zero credit card required.",
		competitorPricing: "$2.70 trial → $23.70/mo auto-renew",
		competitorCatch: "PDF & DOCX downloads locked behind a credit card paywall at checkout.",
		rows: [
			{
				feature: "Unlimited Vector PDF Download",
				dippergo: "100% Free Forever",
				competitor: "Paid subscription required",
			},
			{ feature: "Editable Word (DOCX) Export", dippergo: "Included Free", competitor: "Paid plan only" },
			{ feature: "Credit Card Required", dippergo: "Never", competitor: "Yes, to download" },
			{ feature: "ATS Readability Checker", dippergo: "Free (100% in-browser)", competitor: "Paywalled add-on" },
			{ feature: "Job Application Tracker", dippergo: "Included Free (Kanban)", competitor: "Not included" },
			{ feature: "Offer Comparison Calculator", dippergo: "Included Free", competitor: "Not included" },
			{
				feature: "AI Resume Tailoring",
				dippergo: "3 free credits + pay-as-you-go from $4.99",
				competitor: "Requires monthly plan",
			},
			{
				feature: "Privacy & Open Source",
				dippergo: "MIT Open-Source, private by default",
				competitor: "Proprietary closed platform",
			},
		],
		faqs: [
			{
				question: "Is DipperGo really a free alternative to Zety?",
				answer:
					"Yes. Every core feature Zety paywalls — PDF downloads, Word DOCX exports, all 12 ATS templates, cover letters, and ATS scanning — is 100% free on DipperGo with no trial trap or auto-renewing subscription.",
			},
			{
				question: "Can I import my existing Zety resume into DipperGo?",
				answer:
					"Yes. If you have a PDF or text copy of your resume, upload it directly into DipperGo's importer to populate your work history, education, and skills in seconds.",
			},
			{
				question: "Does DipperGo require a credit card to download a PDF?",
				answer:
					"Never. You can build, edit, preview, and download unlimited high-resolution vector PDF and Microsoft Word (.docx) resumes without ever entering payment information.",
			},
		],
	},
	{
		slug: "resume-io",
		name: "Resume.io",
		headline: "Free Alternative to Resume.io (Unlimited PDF & Word Exports)",
		metaTitle: "DipperGo vs. Resume.io: 100% Free ATS Resume Builder | DipperGo",
		metaDescription:
			"Compare DipperGo vs. Resume.io. Get unlimited vector PDF & Word DOCX downloads, client-side ATS scanning, and 12 recruiter-approved templates with zero recurring subscriptions.",
		verdict:
			"Resume.io restricts free accounts to a single plain-text (.txt) download and charges a recurring subscription ($2.95 trial auto-renewing at $24.95/month) for PDF or DOCX exports. DipperGo includes unlimited vector PDF, Word DOCX, ATS readability checking, and a full job tracker at $0.",
		competitorPricing: "$2.95 trial → $24.95/mo auto-renew",
		competitorCatch: "Free tier only exports unformatted .txt files; PDF/DOCX requires paid subscription.",
		rows: [
			{ feature: "Free PDF Download", dippergo: "Unlimited Vector PDF", competitor: "Plain-text (.txt) only on free" },
			{ feature: "Word (DOCX) Export", dippergo: "Included Free", competitor: "Paid subscription only" },
			{ feature: "ATS Linear Reading Order", dippergo: "100% Verified Vector Text", competitor: "Good (Paid tier)" },
			{ feature: "In-Browser ATS Scanner", dippergo: "Included Free (zero uploads)", competitor: "Not included" },
			{
				feature: "AI Job Description Tailoring",
				dippergo: "Pay-as-you-go (no monthly fee)",
				competitor: "Subscription required",
			},
			{
				feature: "Multi-Language Section Translator",
				dippergo: "1-Click across 11 languages",
				competitor: "Manual editing",
			},
			{ feature: "Offer Comparison Calculator", dippergo: "Included Free", competitor: "Not included" },
		],
		faqs: [
			{
				question: "Why switch from Resume.io to DipperGo?",
				answer:
					"DipperGo eliminates Resume.io's download paywall and recurring monthly subscription. You get unlimited vector PDF and Word DOCX downloads, plus an in-browser ATS readability checker and Kanban job tracker for free.",
			},
			{
				question: "Are DipperGo templates as clean as Resume.io?",
				answer:
					"Yes. DipperGo ships 12 recruiter-approved ATS templates (including Harvard, Silicon, McKinsey, Wall Street, and Modern Split) engineered for crisp typography and Workday/Greenhouse parsing.",
			},
		],
	},
	{
		slug: "novoresume",
		name: "Novoresume",
		headline: "Free Alternative to Novoresume (Multi-Page & Zero Watermarks)",
		metaTitle: "DipperGo vs. Novoresume: Free Multi-Page ATS Resume Builder | DipperGo",
		metaDescription:
			"Compare DipperGo vs. Novoresume. Build multi-page ATS resumes with Word DOCX export, zero watermarks, and free ATS keyword scanning — no $19.99/month subscription.",
		verdict:
			"Novoresume limits free users to a single page, excludes Word DOCX export completely, and locks cover letters and multi-page layouts behind paid plans ($19.99/mo). DipperGo gives you unlimited pages, vector PDF + Word DOCX exports, zero watermarks, and a free ATS scanner.",
		competitorPricing: "$19.99/mo or $99.99/yr",
		competitorCatch: "Free tier capped at 1 page, no Word DOCX export, cover letters paywalled.",
		rows: [
			{
				feature: "Multi-Page Resumes",
				dippergo: "Unlimited Free + Auto-Fit Squeezer",
				competitor: "Paid plan only (1-page free limit)",
			},
			{ feature: "Word (DOCX) Export", dippergo: "Included Free", competitor: "Not available" },
			{ feature: "Cover Letter Builder", dippergo: "Included Free", competitor: "Paid plan only" },
			{ feature: "Forced Watermarks", dippergo: "Never", competitor: "Branding on free tier" },
			{ feature: "ATS Readability Scanner", dippergo: "Included Free (local browser)", competitor: "Limited / Paid" },
			{ feature: "Job Application Tracker", dippergo: "Included Free", competitor: "Not included" },
		],
		faqs: [
			{
				question: "Does DipperGo limit free resumes to 1 page like Novoresume?",
				answer:
					"No. DipperGo supports unlimited pages for free and also includes a 1-click Smart Page Squeezer when you want to tighten a 1.1-page spillover cleanly onto 1 page.",
			},
			{
				question: "Can I export to Microsoft Word (.docx) unlike Novoresume?",
				answer:
					"Yes. DipperGo exports both high-resolution vector PDF and fully editable Microsoft Word (.docx) files with structured headings at $0.",
			},
		],
	},
	{
		slug: "jobscan",
		name: "Jobscan",
		headline: "Free Alternative to Jobscan (Private In-Browser ATS Scanner)",
		metaTitle: "DipperGo vs. Jobscan: Free ATS Resume Checker & Keyword Scanner | DipperGo",
		metaDescription:
			"Compare DipperGo vs. Jobscan. Scan unlimited resume PDFs against job descriptions locally in your browser with zero uploads and no $49.95/month subscription.",
		verdict:
			"Jobscan charges $49.95/month after a handful of free scans and requires uploading your resume to their servers. DipperGo's ATS Checker runs 100% locally in your browser via WebAssembly with unlimited free scans, plus a full ATS resume builder and pay-as-you-go AI tailoring starting at $4.99.",
		competitorPricing: "$49.95/mo (after 5 free scans)",
		competitorCatch: "Heavy $49.95/month subscription for unlimited ATS scans and keyword matching.",
		rows: [
			{ feature: "Unlimited ATS Scans", dippergo: "100% Free Forever", competitor: "5 free scans, then $49.95/mo" },
			{
				feature: "Privacy (File Uploads)",
				dippergo: "Zero uploads (runs locally in browser)",
				competitor: "Uploaded to cloud servers",
			},
			{
				feature: "Job Description Keyword Gap Check",
				dippergo: "Included Free",
				competitor: "Rate-limited on free tier",
			},
			{
				feature: "Built-in Vector Resume Builder",
				dippergo: "12 ATS templates + PDF & DOCX",
				competitor: "Basic builder",
			},
			{
				feature: "AI Resume Tailoring",
				dippergo: "Pay-as-you-go from $4.99 (never expires)",
				competitor: "$49.95/mo subscription",
			},
			{ feature: "Job Tracker & Offer Calculator", dippergo: "Included Free", competitor: "Basic tracker" },
		],
		faqs: [
			{
				question: "How is DipperGo's ATS checker free compared to Jobscan's $49.95/mo?",
				answer:
					"DipperGo executes PDF text extraction, reading-order checks, font encoding audits, and job description keyword matching directly in your browser using WebAssembly — costing $0 in server compute.",
			},
			{
				question: "Does DipperGo check my resume against a specific job description?",
				answer:
					"Yes. Paste any job posting into the ATS Checker to see matched and missing terms immediately, then use AI tailoring to close keyword gaps in one click.",
			},
		],
	},
];

export function getCompetitorComparison(slug: string): CompetitorComparison | undefined {
	return COMPETITOR_COMPARISONS.find((item) => item.slug === slug);
}
