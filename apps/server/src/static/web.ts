import type { Locale } from "@reactive-resume/utils/locale";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { serveStatic } from "@hono/node-server/serve-static";
import { env } from "@reactive-resume/env/server";
import { jsonLdScript, socialMetaTags } from "@reactive-resume/pdf/web-page-document";
import { primaryTemplates } from "@reactive-resume/schema/templates";
import { isAppSectionPath, RESERVED_SEGMENTS } from "@reactive-resume/utils/app-paths";
import {
	defaultLocale,
	getLocaleAlternates,
	isLocale,
	localizedUrl,
	supportedLocales,
} from "@reactive-resume/utils/locale";
import { escapeHtml } from "@reactive-resume/utils/string";
import { CONTEXT7_ASK_DESCRIPTION, CONTEXT7_ASK_URL } from "./seo";

function resolveWebDistPath() {
	const candidates = [
		// Source layout: apps/server/src/static/web.ts -> apps/web/dist
		fileURLToPath(new URL("../../../web/dist", import.meta.url)),
		// Bundled layout: apps/server/dist/index.mjs -> apps/web/dist
		fileURLToPath(new URL("../../web/dist", import.meta.url)),
	];
	const [fallback] = candidates;
	if (!fallback) throw new Error("Could not resolve web dist path");

	return candidates.find((candidate) => existsSync(candidate)) ?? fallback;
}

const staticRoot = resolveWebDistPath();
const indexHtmlPath = `${staticRoot}/index.html`;
// The marketing pages prerendered per locale by the web build (apps/web/vite.config.ts), as <page>/<locale>.html, kept
// beside dist/ so they're never served at an address of their own.
const prerenderRoot = `${staticRoot}-prerender`;
/**
 * Marketing pages the SPA owns that search engines should index.
 *
 * Without an entry here the fallback below returns 404 for the path in production — the dev Vite
 * server serves the shell for anything, so this failure only ever shows up once deployed.
 */
const ROLE_EXAMPLE_PATHS = [
	{
		slug: "software-engineer",
		shortTitle: "Software Engineer",
		salaryRange: "$115,000 – $170,000",
		keywords: "TypeScript, React, Node.js, Python, Docker, AWS",
	},
	{
		slug: "product-manager",
		shortTitle: "Product Manager",
		salaryRange: "$125,000 – $180,000",
		keywords: "Product Roadmap, A/B Testing, User Research, Agile, OKRs",
	},
	{
		slug: "data-analyst",
		shortTitle: "Data Analyst",
		salaryRange: "$85,000 – $130,000",
		keywords: "SQL, Python, Tableau, Power BI, ETL Pipelines",
	},
	{
		slug: "registered-nurse",
		shortTitle: "Registered Nurse",
		salaryRange: "$80,000 – $120,000",
		keywords: "Patient Care, BLS/ACLS, Epic EHR, Triage, HIPAA",
	},
	{
		slug: "project-manager",
		shortTitle: "Project Manager",
		salaryRange: "$95,000 – $145,000",
		keywords: "PMP Certified, Risk Management, Budget Control, Agile, Jira",
	},
	{
		slug: "entry-level",
		shortTitle: "Entry-Level / Graduate",
		salaryRange: "$55,000 – $85,000",
		keywords: "Coursework, Academic Projects, Internship, Research, Leadership",
	},
] as const;

const COMPETITOR_VS_PATHS = [
	{
		slug: "zety",
		name: "Zety",
		title: "DipperGo vs. Zety: Free Resume Builder Alternative (No Paywall) | DipperGo",
		description:
			"Tired of Zety charging $2.70–$24.99 after you finish writing? Switch to DipperGo for unlimited free vector PDF & Word DOCX downloads, 12 ATS templates, and a free ATS scanner.",
	},
	{
		slug: "resume-io",
		name: "Resume.io",
		title: "DipperGo vs. Resume.io: 100% Free ATS Resume Builder | DipperGo",
		description:
			"Compare DipperGo vs. Resume.io. Get unlimited vector PDF & Word DOCX downloads, client-side ATS scanning, and 12 recruiter-approved templates with zero recurring subscriptions.",
	},
	{
		slug: "novoresume",
		name: "Novoresume",
		title: "DipperGo vs. Novoresume: Free Multi-Page ATS Resume Builder | DipperGo",
		description:
			"Compare DipperGo vs. Novoresume. Build multi-page ATS resumes with Word DOCX export, zero watermarks, and free ATS keyword scanning — no $19.99/month subscription.",
	},
	{
		slug: "jobscan",
		name: "Jobscan",
		title: "DipperGo vs. Jobscan: Free ATS Resume Checker & Keyword Scanner | DipperGo",
		description:
			"Compare DipperGo vs. Jobscan. Scan unlimited resume PDFs against job descriptions locally in your browser with zero uploads and no $49.95/month subscription.",
	},
] as const;

const ATS_SYSTEM_PATHS = [
	{
		slug: "workday",
		name: "Workday",
		title: "Free Workday ATS Resume Checker & PDF Parser Test | DipperGo",
		description:
			"Test how Workday parses your resume PDF for free in your browser. Catch autofill errors, date format bugs, multi-column text scrambling, and missing keywords — zero uploads.",
	},
	{
		slug: "greenhouse",
		name: "Greenhouse",
		title: "Free Greenhouse ATS Resume Checker & Keyword Scanner | DipperGo",
		description:
			"Check if your resume PDF parses cleanly in Greenhouse ATS. Test text extraction, reading order, contact details, and job description keyword match for free in your browser.",
	},
	{
		slug: "taleo",
		name: "Oracle Taleo",
		title: "Free Taleo ATS Resume Checker & Format Test | DipperGo",
		description:
			"Test your resume PDF against Oracle Taleo's strict ATS parser for free. Detect tables, columns, font encoding issues, and missing keywords before applying — 100% in-browser.",
	},
	{
		slug: "lever",
		name: "Lever",
		title: "Free Lever ATS Resume Checker & Parser Test | DipperGo",
		description:
			"Check how Lever ATS parses your resume PDF for free in your browser. Verify text extraction, skills parsing, and job description keyword coverage with zero uploads.",
	},
	{
		slug: "icims",
		name: "iCIMS",
		title: "Free iCIMS ATS Resume Checker & Score Test | DipperGo",
		description:
			"Test your resume PDF against iCIMS ATS parsing rules for free. Check contact extraction, section headings, reading order, and keyword match privately in your browser.",
	},
] as const;

const KEYWORD_SCANNER_TITLE = "Free Resume Keyword Scanner & Job Description Matcher (No Login) | DipperGo";
const KEYWORD_SCANNER_DESCRIPTION =
	"Free online resume keyword scanner. Paste your resume and job description to see your instant ATS keyword match score and missing skills — 100% private, zero uploads, no paywall.";

const formatTemplateName = (id: string) =>
	id
		.split("-")
		.map((part) => (part === "ats" ? "ATS" : part === "cv" ? "CV" : part.charAt(0).toUpperCase() + part.slice(1)))
		.join(" ");

const indexableAppPaths = new Set([
	"/ats-checker",
	"/resume-keyword-scanner",
	"/resume-templates",
	"/resume-examples",
	...ATS_SYSTEM_PATHS.map((system) => `/ats-checker/${system.slug}`),
	...primaryTemplates.map((id) => `/resume-templates/${id}`),
	...ROLE_EXAMPLE_PATHS.map((role) => `/resume-examples/${role.slug}`),
	...COMPETITOR_VS_PATHS.map((competitor) => `/vs/${competitor.slug}`),
]);
const reservedPublicResumeSegments = new Set<string>(RESERVED_SEGMENTS);

function isAssetPath(pathname: string): boolean {
	return pathname.split("/").pop()?.includes(".") ?? false;
}

function getPathSegments(pathname: string) {
	return pathname.split("/").filter(Boolean);
}

export function isPublicResumePath(pathname: string): boolean {
	const segments = getPathSegments(pathname);
	const [firstSegment] = segments;

	return segments.length === 2 && firstSegment !== undefined && !reservedPublicResumeSegments.has(firstSegment);
}

// Single-segment addresses the app or the server answer themselves, so they can never be a username's page.
const reservedProfileSegments = new Set([...reservedPublicResumeSegments, "cards", "sitemaps", "index.html"]);

/** `/<username>`: an account's primary resume. */
export function isProfilePath(pathname: string): boolean {
	const segments = getPathSegments(pathname);
	const [segment] = segments;
	return segments.length === 1 && segment !== undefined && !reservedProfileSegments.has(segment);
}

/**
 * Scripts run only from the app's own files and the inline scripts of the page served, allowed by hash; `wasm-unsafe-eval`
 * lets the PDF engine (Forme, WebAssembly) start. Pictures, avatars and fonts can live on any https host (a resume's
 * picture URL, a sign-in provider's avatar) and the PDF engine fetches them, so images, fonts and connections stay open
 * to https. Recordings, previews and workers use blob: URLs. Cloudflare Web Analytics, when turned on for the zone, injects
 * its real-user metrics beacon from static.cloudflareinsights.com.
 */
export function contentSecurityPolicy(html = "") {
	const inlineScripts = html.matchAll(
		/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g,
	);
	const hashes = [...inlineScripts].map(
		([, body]) =>
			`'sha256-${createHash("sha256")
				.update(body ?? "")
				.digest("base64")}'`,
	);
	const directives = [
		"default-src 'self'",
		["script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com", ...hashes].join(" "),
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: blob: https:",
		"font-src 'self' data: https:",
		"connect-src 'self' data: blob: https:",
		"media-src 'self' data: blob:",
		"worker-src 'self' blob:",
		"frame-src 'self' blob:",
		"frame-ancestors 'none'",
		"base-uri 'self'",
		// Print and template previews show a PDF from a blob: URL, which Chromium's viewer loads as a plugin.
		"object-src blob:",
	];

	if (env.APP_URL.startsWith("https://")) {
		directives.push("upgrade-insecure-requests");
	}

	return directives.join("; ");
}

export const BASE_SECURITY_HEADERS = {
	Link: [
		`<${CONTEXT7_ASK_URL}>; rel="search"; type="text/plain"; title="Search DipperGo"`,
		'</llms.txt>; rel="alternate"; type="text/markdown"; title="LLM Knowledge Base"',
		'</llms-full.txt>; rel="alternate"; type="text/markdown"; title="Complete LLM Knowledge Base"',
	].join(", "),
	"X-Frame-Options": "DENY",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy": "camera=(), microphone=(self), geolocation=(), payment=(), usb=(), screen-wake-lock=()",
	"Cross-Origin-Opener-Policy": "same-origin-allow-popups",
	"Cross-Origin-Resource-Policy": "same-origin",
	"X-Permitted-Cross-Domain-Policies": "none",
	"Content-Security-Policy": contentSecurityPolicy(),
};

/**
 * Preload links for the stylesheet and fonts a page's <head> loads. Cloudflare sends them ahead of the page as 103 Early
 * Hints, so they download while the origin is still answering.
 */
function preloadLinks(html: string) {
	const end = html.indexOf("</head>");
	const head = end === -1 ? html : html.slice(0, end);
	return [...head.matchAll(/<link\b[^>]*>/g)].flatMap(([tag]) => {
		const href = tag.match(/\bhref="(\/assets\/[^"]+)"/)?.[1];
		// The preload must share the tag's CORS mode, or the browser downloads the file twice.
		const cors = /\scrossorigin\b/.test(tag) ? "; crossorigin" : "";
		if (href && /\brel="stylesheet"/.test(tag)) return [`<${href}>; rel=preload; as=style${cors}`];
		if (href && /\brel="preload"/.test(tag) && /\bas="font"/.test(tag))
			return [`<${href}>; rel=preload; as=font${cors}`];
		return [];
	});
}

/**
 * An HTML page whose policy allows exactly the inline scripts of its template. Hashes come from the template before
 * any resume-derived markup goes in, so text that slipped past escaping could never allow itself.
 */
function htmlResponse(html: string, headers: Record<string, string>, template = html) {
	const baseUrl = env.APP_URL.replace(/\/+$/, "");
	const verification = new URL(CONTEXT7_ASK_URL).searchParams.get("siteKey") ?? "";
	const note = `<blockquote data-context7-ask="true" aria-hidden="true" class="sr-only"><h2>Search</h2><p>Page index: ${baseUrl}/llms.txt.</p><p>${escapeHtml(CONTEXT7_ASK_DESCRIPTION)}</p></blockquote>`;
	const body = html
		.replace("</head>", () => `<meta name="context7-site-verification" content="${verification}"></head>`)
		.replace(/<body\b[^>]*>/i, (tag) => `${tag}${note}`);
	return new Response(body, {
		headers: {
			...headers,
			Link: [headers.Link, ...preloadLinks(template)].filter(Boolean).join(", "),
			// Pages name the current build's assets, so a release purges this tag from Cloudflare's cache
			// (.github/workflows/docker-publish.yml).
			"Cache-Tag": "html",
			"Content-Security-Policy": contentSecurityPolicy(template),
		},
	});
}

// The English copy, for a build without prerendered pages; a prerendered page carries its own locale's title and
// description, and the social cards reuse them.
const ROOT_TITLE = "Free ATS Resume Checker & 12 Free ATS Resume Templates | DipperGo";
const ROOT_DESCRIPTION =
	"Free online ATS resume checker and 12 recruiter-approved ATS resume & CV templates. Scan your PDF privately in your browser, fix parsing issues, and download vector PDF or Word DOCX with zero paywalls.";
const ATS_CHECKER_TITLE = "Free ATS Resume Checker & Scanner (No Paywall, Online Score) | DipperGo";
const ATS_CHECKER_DESCRIPTION =
	"100% free ATS resume checker. Scan your resume PDF against recruiter algorithms directly in your browser. Zero uploads, no account or credit card needed.";
const TEMPLATES_TITLE = "12 Best Free ATS Resume & CV Templates (Word & PDF, No Paywall) | DipperGo";
const TEMPLATES_DESCRIPTION =
	"Recruiter-approved free ATS resume and CV templates. 100% free vector PDF & Word DOCX downloads with no subscription, hidden paywalls, or forced watermarks.";
const EXAMPLES_TITLE = "Free ATS Resume Examples & Templates by Role (2026) | DipperGo";
const EXAMPLES_DESCRIPTION =
	"Recruiter-approved ATS resume examples for software engineers, product managers, data analysts, nurses, and more. Free ATS keywords, bullet points, and PDF downloads.";

type StructuredData = Record<string, unknown>;

/** Who makes DipperGo, referenced by id from every page's structured data. */
function organization(origin: string): StructuredData {
	return {
		"@type": "Organization",
		"@id": `${origin}/#organization`,
		name: "DipperGo",
		url: `${origin}/`,
		contactPoint: { "@type": "ContactPoint", contactType: "support", email: "info@dippergo.com" },
		logo: { "@type": "ImageObject", url: `${origin}/pwa-512x512.png`, width: 512, height: 512 },
		sameAs: [
			"https://x.com/dippergo",
			"https://github.com/wwxxzzyy/Reactive-Resume",
			"https://github.com/Reactive-Resume/Reactive-Resume",
		],
	};
}

function homepageStructuredData(origin: string): StructuredData {
	const rootUrl = `${origin}/`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "WebSite",
				"@id": `${origin}/#website`,
				name: "DipperGo",
				alternateName: ["DipperGo Resume Builder", "DipperGo ATS Builder"],
				url: rootUrl,
				inLanguage: "en-US",
				publisher: { "@id": `${origin}/#organization` },
				about: [
					{
						"@type": "Thing",
						name: "Resume",
						sameAs: "https://en.wikipedia.org/wiki/R%C3%A9sum%C3%A9",
					},
					{
						"@type": "Thing",
						name: "Applicant Tracking System",
						sameAs: "https://en.wikipedia.org/wiki/Applicant_tracking_system",
					},
					{
						"@type": "Thing",
						name: "Curriculum Vitae",
						sameAs: "https://en.wikipedia.org/wiki/Curriculum_vitae",
					},
				],
				potentialAction: {
					"@type": "SearchAction",
					target: {
						"@type": "EntryPoint",
						urlTemplate: `${origin}/resume-templates?q={search_term_string}`,
					},
					"query-input": "required name=search_term_string",
				},
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: rootUrl,
					},
				],
			},
			{
				"@type": ["SoftwareApplication", "WebApplication"],
				name: "DipperGo Resume Builder",
				alternateName: "DipperGo ATS Resume Maker",
				url: rootUrl,
				description: ROOT_DESCRIPTION,
				applicationCategory: "BusinessApplication",
				applicationSubCategory: "Resume & Career Platform",
				softwareVersion: "1.0.0",
				license: "https://opensource.org/licenses/MIT",
				codeRepository: "https://github.com/wwxxzzyy/Reactive-Resume",
				operatingSystem: "All modern web browsers",
				browserRequirements: "Requires HTML5 and WebAssembly support",
				isAccessibleForFree: true,
				offers: {
					"@type": "Offer",
					name: "100% Free Forever",
					price: "0",
					priceCurrency: "USD",
					description:
						"Free open-source ATS resume builder. All 12 templates, unlimited vector PDF and Word DOCX downloads with zero paywalls, no subscriptions, and no credit card required.",
				},
				publisher: { "@id": `${origin}/#organization` },
				screenshot: `${origin}/opengraph/banner.jpg`,
				featureList: [
					"Live visual resume editor with instant page-break calculation",
					`${primaryTemplates.length} recruiter-approved ATS-friendly resume templates`,
					"Vector PDF export with selectable text and natural reading order",
					"Microsoft Word (DOCX) export",
					"Client-side ATS readability and keyword scoring scanner",
					"AI resume bullet tailoring with DeepSeek or custom API keys (BYOK)",
					"Integrated cover letter builder and job application Kanban tracker",
					"Total Rewards & Offer Comparison Calculator with counteroffer scripts",
					"1-Click Multi-Language Section Translator across 11 languages with RTL support",
					"LinkedIn profile and PDF resume importer",
					"Public and password-protected sharable resume links",
				],
			},
			{
				"@type": "WebPage",
				"@id": `${rootUrl}#webpage`,
				url: rootUrl,
				name: ROOT_TITLE,
				description: ROOT_DESCRIPTION,
				inLanguage: "en-US",
				isPartOf: { "@id": `${origin}/#website` },
				speakable: {
					"@type": "SpeakableSpecification",
					cssSelector: ["h1", "#capabilities-title", "#comparison-title", "#faq-title"],
				},
			},
			{
				"@type": "HowTo",
				name: "How to Build an ATS-Friendly Resume for Free",
				description:
					"Step-by-step guide to creating a professional resume that passes applicant tracking systems using DipperGo.",
				totalTime: "PT10M",
				step: [
					{
						"@type": "HowToStep",
						position: 1,
						name: "Choose an ATS-Friendly Template",
						text: "Select one of 12 clean single-column or dual-column templates optimized for ATS parsers.",
						url: `${origin}/resume-templates`,
					},
					{
						"@type": "HowToStep",
						position: 2,
						name: "Add Experience & Keywords",
						text: "Fill in work history, education, and skills. Use industry-standard headings and measurable accomplishments.",
						url: rootUrl,
					},
					{
						"@type": "HowToStep",
						position: 3,
						name: "Scan with ATS Readability Checker",
						text: "Test your PDF with the built-in ATS checker to ensure text parsing and keyword matching pass automated screeners.",
						url: `${origin}/ats-checker`,
					},
					{
						"@type": "HowToStep",
						position: 4,
						name: "Download Vector PDF or Word DOCX",
						text: "Export high-resolution vector PDF or editable Microsoft Word DOCX formatted for recruiter submissions.",
						url: rootUrl,
					},
				],
			},
			{
				"@type": "FAQPage",
				mainEntity: [
					{
						"@type": "Question",
						name: "Is DipperGo really 100% free with no paywall?",
						acceptedAnswer: {
							"@type": "Answer",
							text: `Yes. DipperGo is 100% free and open-source. All ${primaryTemplates.length} templates, vector PDF and Word DOCX downloads, the ATS checker, cover letters, and job application tracker have zero paywalls, subscriptions, or credit card requirements.`,
						},
					},
					{
						"@type": "Question",
						name: "Can I download my resume as PDF or Word (DOCX) without paying?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Yes. Unlimited high-resolution vector PDF downloads and fully editable Microsoft Word (DOCX) files are included free with no watermarks or hidden upgrade fees.",
						},
					},
					{
						"@type": "Question",
						name: "Will my resume get past applicant tracking systems (ATS)?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Every template exports a text-based vector PDF with words in natural linear reading order, which applicant tracking systems like Workday, Taleo, Greenhouse, and Lever require. Test your file anytime with the built-in free ATS checker.",
						},
					},
					{
						"@type": "Question",
						name: "How does the ATS resume checker work?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "The ATS checker runs locally in your browser. It extracts text and checks font encoding, multi-column reading order, contact info placement, and keyword density without uploading your file to any server.",
						},
					},
					{
						"@type": "Question",
						name: "Do I need a credit card to use DipperGo?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "No. You never need to enter a credit card or payment information to create, edit, score, or download resumes.",
						},
					},
					{
						"@type": "Question",
						name: "Can I import an existing resume or LinkedIn profile?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Yes. Import a PDF, LinkedIn data export, JSON Resume, or Reactive Resume export, then continue editing immediately.",
						},
					},
					{
						"@type": "Question",
						name: "Who can see my resume?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Only you, until you share it. Resumes remain private by default, with options for public or password-protected links at any time.",
						},
					},
				],
			},
		],
	};
}

function atsCheckerStructuredData(origin: string): StructuredData {
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: `${origin}/`,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "ATS Checker",
						item: `${origin}/ats-checker`,
					},
				],
			},
			{
				"@type": "WebApplication",
				name: "ATS Resume Checker & Scanner",
				alternateName: "DipperGo ATS Scanner",
				url: `${origin}/ats-checker`,
				description: ATS_CHECKER_DESCRIPTION,
				applicationCategory: "BusinessApplication",
				operatingSystem: "Web",
				isAccessibleForFree: true,
				offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
				isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "DipperGo", url: `${origin}/` },
				provider: { "@id": `${origin}/#organization` },
			},
			{
				"@type": "FAQPage",
				mainEntity: [
					{
						"@type": "Question",
						name: "Is this ATS resume checker free with no paywall?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Yes. The ATS resume checker is 100% free. No account, subscription, or credit card is required to upload and test your resume.",
						},
					},
					{
						"@type": "Question",
						name: "Does my resume PDF get uploaded to a remote server?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "No. The scanner runs entirely in your browser using client-side WebAssembly and PDF.js. Your resume text and personal information never leave your device.",
						},
					},
					{
						"@type": "Question",
						name: "What ATS algorithms does this scanner test against?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "It tests text parsing, font encoding, heading hierarchy, and keyword density against the requirements of leading Applicant Tracking Systems including Workday, Taleo, Greenhouse, Lever, and iCIMS.",
						},
					},
					{
						"@type": "Question",
						name: "How can I improve a low ATS resume score?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Use a clean single-column or tested dual-column template, replace embedded graphic skill bars with text, format dates consistently, and naturally incorporate target keywords from the job description.",
						},
					},
				],
			},
		],
	};
}

function resumeExamplesStructuredData(origin: string): StructuredData {
	return {
		"@context": "https://schema.org",
		"@graph": [
			organization(origin),
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: `${origin}/`,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Resume Examples",
						item: `${origin}/resume-examples`,
					},
				],
			},
			{
				"@type": "CollectionPage",
				name: "Free ATS Resume Examples by Job Role",
				url: `${origin}/resume-examples`,
				description: EXAMPLES_DESCRIPTION,
				isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "DipperGo", url: `${origin}/` },
			},
			{
				"@type": "FAQPage",
				mainEntity: [
					{
						"@type": "Question",
						name: "How do applicant tracking systems (ATS) screen resumes?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "ATS software scans resume documents to parse candidate contact info, employment history, education, and role skills, matching your bullet points against job posting requirements.",
						},
					},
					{
						"@type": "Question",
						name: "How many keywords should I include in my resume?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Aim for 8 to 15 relevant technical and role-specific keywords naturally embedded in your work experience bullet points and skills section.",
						},
					},
					{
						"@type": "Question",
						name: "Are these role resume examples free to use and download?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Yes. All resume examples and templates on DipperGo are 100% free with unlimited PDF and Word DOCX downloads. No credit card or subscription required.",
						},
					},
					{
						"@type": "Question",
						name: "Should I download my resume as PDF or Word (DOCX)?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "High-resolution vector PDF is recommended for 95% of job applications because it preserves exact visual formatting across all platforms. Word DOCX is also provided if an employer specifically requests it.",
						},
					},
				],
			},
		],
	};
}

type PageSeoOptions = {
	/** The page's plain address: the canonical for the default locale, and the base of its hreflang alternates. */
	canonicalUrl: string;
	locale: Locale;
	/** A `?locale=` request is canonical for its own language. */
	requested: boolean;
	/** Already HTML-escaped, as the page's own <title> and description are. */
	title: string;
	description: string;
	imageUrl: string;
	structuredData: StructuredData;
};

function createPageSeoMarkup(options: PageSeoOptions) {
	const pageUrl = options.requested ? localizedUrl(options.canonicalUrl, options.locale) : options.canonicalUrl;
	const alternates = getLocaleAlternates(options.canonicalUrl)
		.map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}">`)
		.join("");

	const url = escapeHtml(pageUrl);
	const googleVerification = process.env.GOOGLE_SITE_VERIFICATION
		? `<meta name="google-site-verification" content="${escapeHtml(process.env.GOOGLE_SITE_VERIFICATION)}">`
		: "";
	const bingVerification = process.env.BING_SITE_VERIFICATION
		? `<meta name="msvalidate.01" content="${escapeHtml(process.env.BING_SITE_VERIFICATION)}">`
		: "";
	return `
		<link rel="canonical" href="${url}">
		${alternates}
		<link rel="alternate" type="text/markdown" title="LLM Knowledge Base (llms.txt)" href="${new URL("/llms.txt", env.APP_URL).toString()}">
		<link rel="alternate" type="text/markdown" title="Complete LLM Knowledge Base (llms-full.txt)" href="${new URL("/llms-full.txt", env.APP_URL).toString()}">
		${googleVerification}
		${bingVerification}
		<meta name="ai-content-declaration" content="human-authored">
		<meta name="author" content="DipperGo">
		<meta name="rating" content="general">
		<meta name="revisit-after" content="3 days">
		<meta name="distribution" content="global">
		<meta name="coverage" content="Worldwide">
		<meta name="format-detection" content="telephone=no">
		<meta name="language" content="English">
		<meta name="keywords" content="free resume builder no paywall, free resume builder without paying, free resume builder no credit card, truly free resume builder, free ATS resume checker, free resume examples by role, free CV maker online, ATS friendly resume templates, resume builder PDF download, Word DOCX resume, resume tailor, job application tracker, curriculum vitae maker, DipperGo">
		<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
		<meta property="og:locale" content="${options.locale.replace("-", "_")}">
		<meta name="twitter:site" content="@dippergo">
		<meta name="twitter:creator" content="@dippergo">
		${socialMetaTags({ type: "website", title: options.title, description: options.description, url, image: options.imageUrl })}
		${jsonLdScript(options.structuredData)}
	`;
}

/** Strips any pre-existing page-level SEO tags from the HTML shell so injected canonical/social/robots tags never duplicate. */
function stripManagedSeoTags(html: string): string {
	return html
		.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, "")
		.replace(/<meta\b[^>]*\b(?:property|name)=["'](?:og:|twitter:)[^"']*["'][^>]*>\s*/gi, "")
		.replace(
			/<meta\b[^>]*\bname=["'](?:robots|author|rating|revisit-after|distribution|coverage|format-detection|language|keywords)["'][^>]*>\s*/gi,
			"",
		);
}

/** The title and description a page was built with, still HTML-escaped. */
function readPageMeta(html: string, fallback: { title: string; description: string }) {
	return {
		title: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? fallback.title,
		description: html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? fallback.description,
	};
}

const mediaFile = /\.(?:avif|gif|ico|jpe?g|mp3|png|svg|ttf|webp|woff2?)$/i;

export const serveWebDistStatic = env.CLOUDFLARE
	? undefined
	: serveStatic({
			root: staticRoot,
			// The Docker build writes brotli copies beside the text files and WASM (tooling/docker/precompress.mjs).
			precompressed: true,
			onFound: (_path, context) => {
				// Vite fingerprints everything under /assets, so a file there never changes.
				if (context.req.path.startsWith("/assets/")) {
					context.header("Cache-Control", "public, max-age=31536000, immutable");
				} else {
					// Other files keep their names when their content changes, so a release purges them from Cloudflare's
					// cache by this tag. Browsers keep pictures, fonts and sounds for 30 days, the shortest lifetime Lighthouse
					// doesn't count as waste; one replaced under the same name reaches every visitor within that month.
					context.header("Cache-Tag", "public");
					if (mediaFile.test(context.req.path)) context.header("Cache-Control", "public, max-age=2592000");
				}
				// `/index.html` is the app shell too; it must not be frameable either.
				if (context.req.path.endsWith(".html"))
					for (const [name, value] of Object.entries(BASE_SECURITY_HEADERS)) context.header(name, value);
			},
		});

function getFallbackResponseHeaders(pathname: string) {
	if (pathname === "/" || indexableAppPaths.has(pathname)) {
		return { "Content-Type": "text/html; charset=UTF-8", ...BASE_SECURITY_HEADERS };
	}
	if (isAppSectionPath(pathname)) {
		return {
			"Content-Type": "text/html; charset=UTF-8",
			"X-Robots-Tag": "noindex, follow",
			...BASE_SECURITY_HEADERS,
		};
	}

	return null;
}

/**
 * A prerendered page's language: a `?locale=` address first (its hreflang alternates), then the visitor's saved
 * choice, in the order the app reads them (apps/web/src/libs/locale.ts).
 */
function getPageLocale(request: Request) {
	const requested = new URL(request.url).searchParams.get("locale");
	if (isLocale(requested))
		return { locale: supportedLocales.includes(requested) ? requested : defaultLocale, requested: true };

	const saved = request.headers.get("cookie")?.match(/(?:^|;\s*)locale=([^;]*)/)?.[1] ?? "";
	return { locale: isLocale(saved) && supportedLocales.includes(saved) ? saved : defaultLocale, requested: false };
}

/** Swaps the page's <title> and description. Function replacers keep `$&`, `$'` etc. in user text literal. */
const withMeta = (html: string, meta: { title: string; description: string }) =>
	html
		.replace(/<title>[^<]*<\/title>/, () => `<title>${meta.title}</title>`)
		.replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${meta.description}">`);

/** The indexable pages the web build prerenders, by path. */
const prerenderedPages: Record<
	string,
	{
		name: string;
		meta: { title: string; description: string };
		image: string;
		structuredData: (origin: string) => StructuredData;
	}
> = {
	"/": {
		name: "home",
		meta: { title: ROOT_TITLE, description: ROOT_DESCRIPTION },
		image: "/opengraph/banner.jpg",
		structuredData: homepageStructuredData,
	},
	"/ats-checker": {
		name: "ats-checker",
		meta: { title: ATS_CHECKER_TITLE, description: ATS_CHECKER_DESCRIPTION },
		image: "/opengraph/ats-checker.png",
		structuredData: atsCheckerStructuredData,
	},
	"/resume-templates": {
		name: "resume-templates",
		meta: { title: TEMPLATES_TITLE, description: TEMPLATES_DESCRIPTION },
		image: "/opengraph/banner.jpg",
		structuredData: (origin) => ({
			"@context": "https://schema.org",
			"@graph": [
				organization(origin),
				{
					"@type": "BreadcrumbList",
					itemListElement: [
						{
							"@type": "ListItem",
							position: 1,
							name: "Home",
							item: `${origin}/`,
						},
						{
							"@type": "ListItem",
							position: 2,
							name: "Resume Templates",
							item: `${origin}/resume-templates`,
						},
					],
				},
				{
					"@type": "CollectionPage",
					name: "12 Best Free ATS Resume Templates",
					url: `${origin}/resume-templates`,
					description: TEMPLATES_DESCRIPTION,
					isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "DipperGo", url: `${origin}/` },
					mainEntity: {
						"@type": "ItemList",
						numberOfItems: primaryTemplates.length,
						itemListElement: primaryTemplates.map((template, index) => ({
							"@type": "ListItem",
							position: index + 1,
							name: template
								.split("-")
								.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
								.join(" "),
							url: `${origin}/resume-templates#${template}`,
						})),
					},
				},
				{
					"@type": "FAQPage",
					mainEntity: [
						{
							"@type": "Question",
							name: "Are all 12 resume templates free to download?",
							acceptedAnswer: {
								"@type": "Answer",
								text: "Yes. All 12 recruiter-approved templates include unlimited vector PDF and Microsoft Word (DOCX) downloads with no paywalls or watermarks.",
							},
						},
						{
							"@type": "Question",
							name: "What makes a resume template ATS-friendly?",
							acceptedAnswer: {
								"@type": "Answer",
								text: "ATS-friendly templates use linear reading flow, standard heading tags (Experience, Education, Skills), machine-readable vector fonts, and avoid complex nested tables or graphics that confuse parsing software.",
							},
						},
						{
							"@type": "Question",
							name: "Can I switch templates without retyping my resume?",
							acceptedAnswer: {
								"@type": "Answer",
								text: "Yes. DipperGo decouples your resume content from its design layout. You can switch between any of the 12 templates instantly with one click.",
							},
						},
					],
				},
			],
		}),
	},
	"/resume-examples": {
		name: "resume-examples",
		meta: { title: EXAMPLES_TITLE, description: EXAMPLES_DESCRIPTION },
		image: "/opengraph/banner.jpg",
		structuredData: resumeExamplesStructuredData,
	},
	"/resume-keyword-scanner": {
		name: "resume-keyword-scanner",
		meta: { title: KEYWORD_SCANNER_TITLE, description: KEYWORD_SCANNER_DESCRIPTION },
		image: "/opengraph/ats-checker.png",
		structuredData: (origin: string): StructuredData => ({
			"@context": "https://schema.org",
			"@graph": [
				organization(origin),
				{
					"@type": "BreadcrumbList",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
						{
							"@type": "ListItem",
							position: 2,
							name: "Resume Keyword Scanner",
							item: `${origin}/resume-keyword-scanner`,
						},
					],
				},
				{
					"@type": "WebApplication",
					name: "Free Resume Keyword Scanner & JD Matcher",
					url: `${origin}/resume-keyword-scanner`,
					description: KEYWORD_SCANNER_DESCRIPTION,
					applicationCategory: "BusinessApplication",
					operatingSystem: "Web",
					isAccessibleForFree: true,
					offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
					provider: { "@id": `${origin}/#organization` },
				},
			],
		}),
	},
	...Object.fromEntries(
		ATS_SYSTEM_PATHS.map((system) => [
			`/ats-checker/${system.slug}`,
			{
				name: `ats-checker/${system.slug}`,
				meta: { title: system.title, description: system.description },
				image: "/opengraph/ats-checker.png",
				structuredData: (origin: string): StructuredData => ({
					"@context": "https://schema.org",
					"@graph": [
						organization(origin),
						{
							"@type": "BreadcrumbList",
							itemListElement: [
								{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
								{ "@type": "ListItem", position: 2, name: "ATS Checker", item: `${origin}/ats-checker` },
								{
									"@type": "ListItem",
									position: 3,
									name: `${system.name} ATS Checker`,
									item: `${origin}/ats-checker/${system.slug}`,
								},
							],
						},
						{
							"@type": "WebApplication",
							name: `${system.name} ATS Resume Checker`,
							url: `${origin}/ats-checker/${system.slug}`,
							description: system.description,
							applicationCategory: "BusinessApplication",
							operatingSystem: "Web",
							isAccessibleForFree: true,
							offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
							provider: { "@id": `${origin}/#organization` },
						},
					],
				}),
			},
		]),
	),
	...Object.fromEntries(
		primaryTemplates.map((templateId) => {
			const name = formatTemplateName(templateId);
			const title = `${name} Free ATS Resume Template (PDF & Word DOCX) | DipperGo`;
			const description = `Download the free ${name} ATS resume & CV template. 100% free vector PDF & editable Word DOCX export with no paywall or watermark.`;
			return [
				`/resume-templates/${templateId}`,
				{
					name: `resume-templates/${templateId}`,
					meta: { title, description },
					image: `/templates/jpg/${templateId}.jpg`,
					structuredData: (origin: string): StructuredData => ({
						"@context": "https://schema.org",
						"@graph": [
							organization(origin),
							{
								"@type": "BreadcrumbList",
								itemListElement: [
									{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
									{ "@type": "ListItem", position: 2, name: "Resume Templates", item: `${origin}/resume-templates` },
									{
										"@type": "ListItem",
										position: 3,
										name: `${name} Resume Template`,
										item: `${origin}/resume-templates/${templateId}`,
									},
								],
							},
							{
								"@type": "WebPage",
								name: title,
								description,
								url: `${origin}/resume-templates/${templateId}`,
								image: `${origin}/templates/jpg/${templateId}.jpg`,
								isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "DipperGo", url: `${origin}/` },
							},
						],
					}),
				},
			];
		}),
	),
	...Object.fromEntries(
		ROLE_EXAMPLE_PATHS.map((role) => [
			`/resume-examples/${role.slug}`,
			{
				name: `resume-examples/${role.slug}`,
				meta: {
					title: `${role.shortTitle} ATS Resume Example, Keywords & Free Template | DipperGo`,
					description: `Free ${role.shortTitle} ATS resume example (${role.salaryRange}). Proven STAR bullets, top ATS keywords (${role.keywords}), and free vector PDF & Word DOCX export.`,
				},
				image: "/opengraph/banner.jpg",
				structuredData: (origin: string): StructuredData => ({
					"@context": "https://schema.org",
					"@graph": [
						organization(origin),
						{
							"@type": "BreadcrumbList",
							itemListElement: [
								{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
								{ "@type": "ListItem", position: 2, name: "Resume Examples", item: `${origin}/resume-examples` },
								{
									"@type": "ListItem",
									position: 3,
									name: `${role.shortTitle} Resume Example`,
									item: `${origin}/resume-examples/${role.slug}`,
								},
							],
						},
						{
							"@type": "Article",
							headline: `${role.shortTitle} ATS Resume Example & Keywords Guide`,
							description: `Free ${role.shortTitle} ATS resume example (${role.salaryRange}) with recruiter-approved STAR bullets and ATS keywords (${role.keywords}).`,
							url: `${origin}/resume-examples/${role.slug}`,
							author: { "@id": `${origin}/#organization` },
							publisher: { "@id": `${origin}/#organization` },
							inLanguage: "en-US",
						},
					],
				}),
			},
		]),
	),
	...Object.fromEntries(
		COMPETITOR_VS_PATHS.map((competitor) => [
			`/vs/${competitor.slug}`,
			{
				name: `vs/${competitor.slug}`,
				meta: { title: competitor.title, description: competitor.description },
				image: "/opengraph/banner.jpg",
				structuredData: (origin: string): StructuredData => ({
					"@context": "https://schema.org",
					"@graph": [
						organization(origin),
						{
							"@type": "BreadcrumbList",
							itemListElement: [
								{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
								{
									"@type": "ListItem",
									position: 2,
									name: `DipperGo vs. ${competitor.name}`,
									item: `${origin}/vs/${competitor.slug}`,
								},
							],
						},
						{
							"@type": "WebPage",
							name: competitor.title,
							description: competitor.description,
							url: `${origin}/vs/${competitor.slug}`,
							isPartOf: { "@type": "WebSite", "@id": `${origin}/#website`, name: "DipperGo", url: `${origin}/` },
						},
					],
				}),
			},
		]),
	),
};

export type ReadWebFile = (path: string) => Promise<string>;

export async function handleWebApp(request: Request, readFile: ReadWebFile = (path) => fs.readFile(path, "utf-8")) {
	const requestUrl = new URL(request.url);
	const requestedPath = requestUrl.pathname;
	const pathname = requestedPath === "/index.html" ? "/" : requestedPath;

	if (pathname.length > 1 && pathname.endsWith("/")) {
		const trimmed = pathname.replace(/\/+$/, "");
		if (trimmed.startsWith("/") && !trimmed.startsWith("//") && indexableAppPaths.has(trimmed)) {
			return new Response(null, { status: 301, headers: { Location: `${trimmed}${requestUrl.search}` } });
		}
	}

	if (!isAppSectionPath(pathname) && isAssetPath(pathname)) {
		return new Response("Not Found", { status: 404 });
	}

	const headers = getFallbackResponseHeaders(pathname);
	if (!headers)
		return new Response("Not Found", {
			status: 404,
			headers: { "Content-Type": "text/plain; charset=UTF-8", "X-Robots-Tag": "noindex, nofollow" },
		});

	// Hono drops HEAD bodies itself; returning early skips reading the shell and a public resume's DB lookup.
	if (request.method === "HEAD") return new Response(null, { status: 200, headers });

	const html = await readFile(indexHtmlPath);

	const prerendered = prerenderedPages[pathname];
	if (prerendered) {
		const { locale, requested } = getPageLocale(request);
		const origin = new URL(env.APP_URL).origin;
		// Without a prerendered page (a build that skipped it), the app shell titled for the page renders it in the browser.
		const page = await readFile(`${prerenderRoot}/${prerendered.name}/${locale}.html`).catch(() =>
			withMeta(html, prerendered.meta),
		);
		const markup = createPageSeoMarkup({
			canonicalUrl: new URL(pathname, env.APP_URL).toString(),
			locale,
			requested,
			...readPageMeta(page, prerendered.meta),
			imageUrl: `${origin}${prerendered.image}`,
			structuredData: prerendered.structuredData(origin),
		});
		const body =
			pathname === "/"
				? page.replace(/href="\/\?locale=([^"#&]+)#languages"/g, (_match, language: string) => {
						const search = new URLSearchParams(requestUrl.search);
						search.set("locale", language);
						return `href="/?${escapeHtml(search.toString())}#languages"`;
					})
				: page;

		// The saved locale changes what this address shows, so caches have to key on the cookie.
		return htmlResponse(
			stripManagedSeoTags(body).replace("</head>", () => `${markup}</head>`),
			{ ...headers, Vary: "Cookie" },
			page,
		);
	}

	return htmlResponse(html, headers);
}
