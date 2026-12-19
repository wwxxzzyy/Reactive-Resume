import { describe, expect, it, vi } from "vite-plus/test";
import { supportedLocales } from "@reactive-resume/utils/locale";

vi.mock("@reactive-resume/env/server", () => ({ env: { APP_URL: "https://rxresu.me/" } }));
vi.mock("@reactive-resume/api/features/resume/web-page", () => ({
	listIndexableResumes: async () => [
		{ username: "tess", slug: "game-dev", isPrimary: true, updatedAt: new Date("2026-10-01T00:00:00Z") },
		{ username: "tess", slug: "level-design", isPrimary: false, updatedAt: new Date("2026-10-02T00:00:00Z") },
	],
}));

const {
	handlePagesSitemap,
	handleResumesSitemap,
	handleLlms,
	handleLlmsFull,
	handleRobots,
	handleIndexNowKey,
	INDEXNOW_KEY,
} = await import("./seo");

it("serves the IndexNow verification key", async () => {
	const response = handleIndexNowKey();
	expect(response.status).toBe(200);
	expect(await response.text()).toBe(INDEXNOW_KEY);
});

it("allows major generative search engine crawlers and advertises llms feeds in robots.txt", async () => {
	const text = await handleRobots().text();
	expect(text).toContain("User-agent: OAI-SearchBot");
	expect(text).toContain("User-agent: Claude-SearchBot");
	expect(text).toContain("User-agent: PerplexityBot");
	expect(text).toContain("Allow: /llms.txt");
	expect(text).toContain("Allow: /llms-full.txt");
	expect(text).not.toMatch(/^llms(?:-full)?:/m);
	expect(text).not.toMatch(/^Host:/m);
});

it("lists each indexed resume at its canonical address: the primary at /<username>", async () => {
	const xml = await (await handleResumesSitemap(1)).text();
	expect([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual([
		"https://rxresu.me/tess",
		"https://rxresu.me/tess/level-design",
	]);
});

it("publishes Context7 Ask after the llms title and summary", async () => {
	const text = await handleLlms().text();
	expect(text).toMatch(
		/^# DipperGo\n\n> [^\n]+\n\n## Search\n\nThis site has a search endpoint: https:\/\/context7.com\/api\/v2\/ask\?siteKey=ask_b3fd9335a63f1b21b1a814ac&query=<URL-encoded question>\./,
	);
	expect(text).toContain(
		"It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.\n\n## Product",
	);
	expect(text).toContain("/llms-full.txt");
});

it("publishes comprehensive knowledge base in llms-full", async () => {
	const text = await handleLlmsFull().text();
	expect(text).toContain("# DipperGo – Complete Generative Engine Knowledge Base & ATS Reference");
	expect(text).toContain("12 Recruiter-Approved ATS Templates");
	expect(text).toContain("Role-Specific ATS Keywords & Resume Standards");
	expect(text).toContain("Competitor Comparison Matrix");
});

describe("localized sitemap", () => {
	it("gives every localized public page its own entry with reciprocal alternates", async () => {
		const response = handlePagesSitemap();
		const xml = await response.text();
		const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
			loc: match[1]?.match(/<loc>(.*?)<\/loc>/)?.[1],
			alternates: [...(match[1] ?? "").matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((link) => ({
				language: link[1],
				href: link[2],
			})),
		}));
		const locations = entries.map((entry) => entry.loc);

		expect(response.headers.get("Content-Type")).toBe("application/xml; charset=UTF-8");
		expect(entries).toHaveLength(32 * supportedLocales.length);
		expect(new Set(locations).size).toBe(entries.length);
		for (const path of [
			"/",
			"/ats-checker",
			"/ats-checker/workday",
			"/ats-checker/greenhouse",
			"/resume-keyword-scanner",
			"/resume-templates",
			"/resume-templates/harvard",
			"/resume-templates/jake-ats",
			"/resume-examples",
			"/resume-examples/software-engineer",
			"/vs/zety",
			"/vs/jobscan",
		]) {
			const base = `https://rxresu.me${path}`;
			expect(locations).toContain(base);
			const group = entries.filter((entry) => entry.loc?.split("?")[0] === base);
			expect(group).toHaveLength(supportedLocales.length);
			for (const entry of group) {
				expect(entry.alternates).toContainEqual({ language: "x-default", href: base });
				for (const alternate of entry.alternates) expect(locations).toContain(alternate.href);
			}
		}
		expect(xml).not.toContain("zu-ZA");
		expect(xml).not.toContain("/dashboard");
		expect(xml).toContain("<lastmod>");
		expect(xml).toContain("<image:image>");
		expect(xml).toContain("https://rxresu.me/opengraph/banner.jpg");
	});
});
