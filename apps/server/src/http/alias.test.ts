import { describe, expect, it, vi } from "vite-plus/test";

vi.mock("@reactive-resume/env/server", () => ({
	env: { APP_URL: "https://rxresu.me", APP_ALIAS_URL: "https://rx.cv" },
}));

const { handleAlias, onAppDomain } = await import("./alias");

const visit = (path: string) => handleAlias(new Request(`https://rx.cv${path}`));

describe("the app's alias domain", () => {
	it.each(["/auth/login?redirect=%2Fdashboard", "/dashboard", "/builder/abc", "/agent/new"])(
		"moves %s to the app's own address for good",
		(path) => {
			const response = visit(path);
			expect(response?.status).toBe(301);
			expect(response?.headers.get("Location")).toBe(`https://rxresu.me${path}`);
		},
	);

	it.each(["/", "/tess", "/tess/game-dev", "/resume-templates", "/api/rpc/flags/get", "/authors"])(
		"serves %s itself",
		(path) => {
			expect(visit(path)).toBeNull();
		},
	);

	it("keeps a path that looks like another host on the app's own address", () => {
		expect(onAppDomain(new URL("https://rx.cv//evil.example/login?next=1"))).toBe(
			"https://rxresu.me//evil.example/login?next=1",
		);
	});

	it.each(["/", "/ats-checker", "/resume-templates", "/auth/register"])(
		"redirects www counterpart to canonical app domain for %s",
		(path) => {
			const response = handleAlias(new Request(`https://www.rxresu.me${path}`));
			expect(response?.status).toBe(301);
			expect(response?.headers.get("Location")).toBe(`https://rxresu.me${path}`);
		},
	);

	it("301-redirects proxied HTTP requests on the canonical host to HTTPS", () => {
		const forwarded = handleAlias(
			new Request("http://rxresu.me/ats-checker?ref=1", { headers: { "x-forwarded-proto": "http" } }),
		);
		expect(forwarded?.status).toBe(301);
		expect(forwarded?.headers.get("Location")).toBe("https://rxresu.me/ats-checker?ref=1");

		const cloudflare = handleAlias(
			new Request("http://rxresu.me/", { headers: { "cf-visitor": '{"scheme":"http"}' } }),
		);
		expect(cloudflare?.status).toBe(301);
		expect(cloudflare?.headers.get("Location")).toBe("https://rxresu.me/");

		expect(
			handleAlias(new Request("http://rxresu.me/", { headers: { "cf-visitor": '{"scheme":"https"}' } })),
		).toBeNull();
		expect(handleAlias(new Request("http://rxresu.me/", { headers: { "x-forwarded-proto": "https" } }))).toBeNull();
		expect(
			handleAlias(new Request("http://localhost:3000/api/health", { headers: { "x-forwarded-proto": "http" } })),
		).toBeNull();
	});
});
