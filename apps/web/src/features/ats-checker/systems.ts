export type AtsSystemGuide = {
	slug: "workday" | "greenhouse" | "taleo" | "lever" | "icims";
	name: string;
	title: string;
	description: string;
	headline: string;
	intro: string;
	usedBy: string;
	pitfalls: readonly { title: string; detail: string }[];
	checklist: readonly string[];
	faqs: readonly { question: string; answer: string }[];
};

export const ATS_SYSTEMS: readonly AtsSystemGuide[] = [
	{
		slug: "workday",
		name: "Workday",
		title: "Free Workday ATS Resume Checker & PDF Parser Test | DipperGo",
		description:
			"Test how Workday parses your resume PDF for free in your browser. Catch autofill errors, date format bugs, multi-column text scrambling, and missing keywords — zero uploads.",
		headline: "Free Workday ATS Resume Checker",
		intro:
			"Workday powers over half of Fortune 500 hiring portals — and is notorious for scrambling multi-column PDFs and dropping dates during autofill. Scan your PDF privately in your browser to see what Workday actually extracts.",
		usedBy: "Amazon, Netflix, Salesforce, Target, Visa, and 50%+ of Fortune 500 enterprises",
		pitfalls: [
			{
				title: "Multi-column text collisions",
				detail: "Workday's parser reads left-to-right across lines; unaligned sidebars merge skills into job bullets.",
			},
			{
				title: "Non-standard date formats",
				detail: "Writing 'Summer 2024' or '2022–Present' without months can fail Workday's timeline extraction.",
			},
			{
				title: "Headers & footers ignored",
				detail: "Contact info placed inside PDF running headers or footers often disappears from candidate profiles.",
			},
			{
				title: "Graphic skill bars & icons",
				detail: "Canva/Figma progress bars and icon-only phone/email labels extract as blank or garbled Unicode.",
			},
		],
		checklist: [
			"Use a single-column vector PDF (like Harvard, Silicon, or Jake ATS) with standard left-aligned headings.",
			"Format all employment dates consistently as 'MMM YYYY – MMM YYYY' (e.g., Jan 2023 – Present).",
			"Keep your email, phone, and LinkedIn URL in the main body top block — never inside a header/footer box.",
			"Use standard section headings: Experience, Education, Skills, Certifications.",
		],
		faqs: [
			{
				question: "Does Workday prefer PDF or Word (.docx) resumes?",
				answer:
					"Workday parses both text-based vector PDFs and clean .docx files reliably. Avoid scanned/image PDFs or Canva exports where text is outlined into curves.",
			},
			{
				question: "Why does Workday autofill mess up my job titles and dates?",
				answer:
					"Workday expects Job Title, Company, and Month/Year dates on clean adjacent lines without floating text boxes or tables. Running a parser extraction check reveals the exact text order Workday sees.",
			},
			{
				question: "Is this Workday ATS checker free and private?",
				answer:
					"Yes. DipperGo runs 100% client-side in your browser using WebAssembly and PDF.js. Zero files are uploaded to any server, and no login is required.",
			},
		],
	},
	{
		slug: "greenhouse",
		name: "Greenhouse",
		title: "Free Greenhouse ATS Resume Checker & Keyword Scanner | DipperGo",
		description:
			"Check if your resume PDF parses cleanly in Greenhouse ATS. Test text extraction, reading order, contact details, and job description keyword match for free in your browser.",
		headline: "Free Greenhouse ATS Resume Checker",
		intro:
			"Greenhouse is the default ATS for high-growth tech companies and startups. While Greenhouse doesn't auto-reject by score alone, recruiters rely on its keyword search and PDF preview — broken text layers make your resume invisible in recruiter searches.",
		usedBy: "Stripe, Airbnb, DoorDash, HubSpot, Pinterest, and thousands of tech companies",
		pitfalls: [
			{
				title: "Unsearchable text layers",
				detail:
					"Design-tool exports with broken font encoding or outlined text won't show up when recruiters search keywords.",
			},
			{
				title: "Missing exact skill variants",
				detail: "Greenhouse search relies on exact term matching (e.g., 'TypeScript' vs 'TS', 'Kubernetes' vs 'K8s').",
			},
			{
				title: "Dense walls of text",
				detail:
					"Greenhouse renders your PDF directly in the recruiter scorecard — cluttered layouts fail the 6-second review.",
			},
			{
				title: "Broken hyperlinks & contact links",
				detail: "Malformed GitHub/LinkedIn URLs or missing mailto text slow down technical hiring managers.",
			},
		],
		checklist: [
			"Verify every word in your PDF is selectable and searchable using our in-browser text extractor.",
			"Include both full names and common acronyms for core skills (e.g., 'Kubernetes (K8s)', 'Search Engine Optimization (SEO)').",
			"Lead each bullet with a measurable outcome so recruiters scanning Greenhouse's preview spot impact immediately.",
			"Compare your resume against the target Greenhouse job posting to catch missing required skills.",
		],
		faqs: [
			{
				question: "Does Greenhouse ATS automatically reject resumes?",
				answer:
					"Greenhouse does not auto-reject resumes using a hidden AI score, but recruiters filter and search candidates by keywords and Knockout Questions. If your PDF text doesn't extract cleanly, your resume won't match recruiter searches.",
			},
			{
				question: "What is the best resume format for Greenhouse?",
				answer:
					"A crisp, single-column vector PDF (such as Silicon, Linear Mono, or Jake ATS) preserves exact visual polish in Greenhouse's recruiter viewer while keeping 100% searchable text.",
			},
			{
				question: "Can I check my resume against a Greenhouse job description?",
				answer:
					"Yes. Paste the Greenhouse job description into the optional job posting field above or use our standalone Resume Keyword Scanner to see matched and missing terms instantly.",
			},
		],
	},
	{
		slug: "taleo",
		name: "Oracle Taleo",
		title: "Free Taleo ATS Resume Checker & Format Test | DipperGo",
		description:
			"Test your resume PDF against Oracle Taleo's strict ATS parser for free. Detect tables, columns, font encoding issues, and missing keywords before applying — 100% in-browser.",
		headline: "Free Oracle Taleo ATS Resume Checker",
		intro:
			"Oracle Taleo is one of the strictest legacy ATS parsers still used by major corporations, banks, healthcare networks, and government contractors. Even minor formatting traps like tables or two-column layouts can corrupt your Taleo profile.",
		usedBy: "Oracle, Boeing, Lockheed Martin, healthcare systems, and Fortune 500 enterprises",
		pitfalls: [
			{
				title: "Tables and text boxes break parsing",
				detail: "Taleo flattens table cells unpredictably, mixing dates, job titles, and bullet points out of order.",
			},
			{
				title: "Two-column layouts get scrambled",
				detail: "Legacy Taleo parsers struggle with sidebars — single-column templates are strongly recommended.",
			},
			{
				title: "Exact keyword matching matters heavily",
				detail: "Taleo's ReqRank scoring relies heavily on exact keyword presence from the job requisition.",
			},
			{
				title: "Custom bullet symbols & decorative fonts",
				detail:
					"Fancy icons or non-standard Unicode bullets can turn into garbled characters in Taleo's plain-text view.",
			},
		],
		checklist: [
			"Always use a strict single-column template (Harvard, Wall Street, or McKinsey) for Taleo applications.",
			"Avoid tables, text boxes, graphics, photos, and multi-column skill grids.",
			"Mirror exact skill phrases from the job requisition (e.g., 'Project Management' not just 'Managed projects').",
			"Use standard round bullets and standard fonts with clean Unicode mapping.",
		],
		faqs: [
			{
				question: "Why is Taleo harder to pass than newer ATS platforms?",
				answer:
					"Oracle Taleo uses older rule-based parsing and keyword ranking. It is less forgiving of creative layouts, tables, and abbreviations than modern platforms.",
			},
			{
				question: "Should I upload PDF or Word (.docx) to Taleo?",
				answer:
					"Both clean vector PDF and .docx work, though some older Taleo portals handle .docx slightly better. DipperGo lets you export both formats for free.",
			},
			{
				question: "How does DipperGo test Taleo compatibility?",
				answer:
					"DipperGo inspects your PDF's raw text stream, column order, font encoding, contact extraction, heading hierarchy, and job description keyword coverage directly in your browser.",
			},
		],
	},
	{
		slug: "lever",
		name: "Lever",
		title: "Free Lever ATS Resume Checker & Parser Test | DipperGo",
		description:
			"Check how Lever ATS parses your resume PDF for free in your browser. Verify text extraction, skills parsing, and job description keyword coverage with zero uploads.",
		headline: "Free Lever ATS Resume Checker",
		intro:
			"Lever combines an ATS and recruiting CRM used by fast-moving tech and product teams. Lever automatically extracts skills and builds candidate profiles from your resume PDF — test your file to ensure nothing gets missed.",
		usedBy: "Netflix, KPMG, Atlassian, Shopify, and growth-stage SaaS companies",
		pitfalls: [
			{
				title: "Skills buried in dense paragraphs",
				detail: "Lever auto-tags skills best when you include a dedicated, cleanly delimited Skills section.",
			},
			{
				title: "Image-based or flattened PDFs",
				detail: "Flattened PDFs prevent Lever from indexing your resume text for internal recruiter searches.",
			},
			{
				title: "Inconsistent job title formatting",
				detail: "Clear 'Role — Company — Dates' structure helps Lever populate candidate experience timelines cleanly.",
			},
			{
				title: "Missing portfolio/GitHub text URLs",
				detail: "Hyperlinked words like 'Portfolio' without the visible URL can lose the link in plain-text views.",
			},
		],
		checklist: [
			"Include a clear 'Skills' section with comma-separated technical and domain keywords.",
			"Keep visible URLs for LinkedIn, GitHub, or portfolio sites in your contact header.",
			"Verify linear reading order and clean Unicode text extraction with the scanner above.",
			"Tailor your top 3 bullets to mirror the Lever job posting's core requirements.",
		],
		faqs: [
			{
				question: "Does Lever ATS support stemming and keyword variations?",
				answer:
					"Lever handles basic word variations better than older systems, but exact technical terms and certifications still surface higher when recruiters search candidate pools.",
			},
			{
				question: "Can I use a two-column template for Lever?",
				answer:
					"A single-column template is safest, though cleanly structured vector two-column templates (like Modern Split) also parse well when text order is linear.",
			},
			{
				question: "Is my resume stored when I run this check?",
				answer: "No. Everything runs locally in your browser via WebAssembly — your resume never leaves your device.",
			},
		],
	},
	{
		slug: "icims",
		name: "iCIMS",
		title: "Free iCIMS ATS Resume Checker & Score Test | DipperGo",
		description:
			"Test your resume PDF against iCIMS ATS parsing rules for free. Check contact extraction, section headings, reading order, and keyword match privately in your browser.",
		headline: "Free iCIMS ATS Resume Checker",
		intro:
			"iCIMS is one of the largest enterprise ATS platforms across healthcare, retail, manufacturing, and Fortune 1000 companies. iCIMS scores and indexes parsed resume fields — make sure your formatting doesn't drop critical experience or credentials.",
		usedBy: "Enterprise healthcare networks, retail leaders, logistics, and Fortune 1000 companies",
		pitfalls: [
			{
				title: "Missing license & certification keywords",
				detail:
					"Healthcare and enterprise iCIMS filters heavily weight exact certifications (e.g., BLS, ACLS, PMP, CPA).",
			},
			{
				title: "Creative section headings",
				detail: "Renaming 'Experience' to 'My Journey' can prevent iCIMS from categorizing your work history.",
			},
			{
				title: "Columns and floating text boxes",
				detail: "Complex multi-column layouts can scramble job descriptions and dates in iCIMS candidate profiles.",
			},
			{
				title: "Special characters in contact details",
				detail: "Icons instead of text labels or embedded contact images can drop phone numbers and emails.",
			},
		],
		checklist: [
			"Use standard headings: Professional Summary, Experience, Education, Skills, Certifications.",
			"Stick to a single-column ATS-safe template with clean vector text.",
			"Spell out key certifications and licenses alongside their acronyms.",
			"Check keyword coverage against the exact iCIMS job description before submitting.",
		],
		faqs: [
			{
				question: "How does iCIMS parse resumes?",
				answer:
					"iCIMS extracts text into structured candidate profile fields (contact, work history, education, skills) and indexes keywords for recruiter matching and search.",
			},
			{
				question: "Is PDF or DOCX better for iCIMS?",
				answer:
					"Both text-based vector PDFs and clean Word (.docx) files work well in iCIMS. DipperGo exports both formats for free so you can upload whichever the portal requests.",
			},
			{
				question: "How can I fix issues found by this iCIMS checker?",
				answer:
					"After scanning your PDF, click 'Fix these in the editor' to import your resume into a clean single-column ATS template and export a fresh PDF or Word DOCX.",
			},
		],
	},
];

export const getAtsSystem = (slug: string) => ATS_SYSTEMS.find((system) => system.slug === slug);
