/**
 * Renders the public marketing pages, the landing page and the ATS checker, to HTML, one file per locale, at build time
 * (see `prerenderPages` in vite.config.ts). The server sends the file for the visitor's locale, so every heading and
 * paragraph is in the first response and the page paints before any JavaScript runs; React renders the live page in
 * its place once the route has loaded.
 */
import type { IconProps } from "@phosphor-icons/react";
import type { Locale } from "@reactive-resume/utils/locale";
import type { ReactNode } from "react";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { IconContext } from "@phosphor-icons/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRootRoute, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { isRTL, supportedLocales } from "@reactive-resume/utils/locale";
import { Homepage } from "./page";
import { AtsCheckerPage } from "@/features/ats-checker/page";
import { COMPETITOR_COMPARISONS } from "@/features/compare/data";
import { CompetitorComparisonPage } from "@/features/compare/page";
import { RESUME_ROLE_EXAMPLES } from "@/features/examples/data";
import { ResumeExamplesPage } from "@/features/examples/page";
import { TemplateGallery } from "@/features/templates/gallery";
import { ThemeProvider } from "@/features/theme/provider";
import { getLocaleMessages } from "@/libs/locale";
import { getAtsCheckerMeta, getHomepageMeta, getResumeExamplesMeta, getTemplatesMeta } from "@/libs/seo";
import { Header } from "@/routes/_home/-sections/header";

export const locales = supportedLocales;

// Matches the root route's icon defaults (routes/__root.tsx), which the marketing header's icons inherit.
const iconContextValue: IconProps = { size: 16, weight: "regular" };

type PrerenderPageEntry = {
	path: string;
	meta: () => { title: string; description: string };
	render: () => ReactNode;
};

const rolePages = Object.fromEntries(
	RESUME_ROLE_EXAMPLES.map((role): [string, PrerenderPageEntry] => [
		`resume-examples/${role.id}`,
		{
			path: `/resume-examples/${role.id}`,
			meta: () => ({
				title: `${role.shortTitle} ATS Resume Example, Keywords & Free Template | DipperGo`,
				description: `Free ${role.shortTitle} ATS resume example (${role.salaryRange}). Proven STAR bullets, top ATS keywords (${role.keywords.slice(0, 5).join(", ")}), and free vector PDF & Word DOCX export.`,
			}),
			render: () => (
				<>
					<Header />
					<ResumeExamplesPage initialRoleId={role.id} />
				</>
			),
		},
	]),
);

const competitorPages = Object.fromEntries(
	COMPETITOR_COMPARISONS.map((comparison): [string, PrerenderPageEntry] => [
		`vs/${comparison.slug}`,
		{
			path: `/vs/${comparison.slug}`,
			meta: () => ({
				title: comparison.metaTitle,
				description: comparison.metaDescription,
			}),
			render: () => (
				<>
					<Header />
					<CompetitorComparisonPage comparison={comparison} />
				</>
			),
		},
	]),
);

const pages: Record<string, PrerenderPageEntry> = {
	home: { path: "/", meta: getHomepageMeta, render: () => <Homepage /> },
	"resume-templates": {
		path: "/resume-templates",
		meta: getTemplatesMeta,
		render: () => (
			<>
				<Header />
				<TemplateGallery />
			</>
		),
	},
	"resume-examples": {
		path: "/resume-examples",
		meta: getResumeExamplesMeta,
		render: () => (
			<>
				<Header />
				<ResumeExamplesPage />
			</>
		),
	},
	// What the /_home layout renders around the checker for a signed-out visitor (routes/_home/route.tsx).
	"ats-checker": {
		path: "/ats-checker",
		meta: getAtsCheckerMeta,
		render: () => (
			<>
				<Header />
				<AtsCheckerPage signedIn={false} importPending={false} />
			</>
		),
	},
	...rolePages,
	...competitorPages,
};

type PrerenderedPage = string;
export const prerenderedPages = Object.keys(pages);

export async function renderPage(name: PrerenderedPage, locale: Locale) {
	const page = pages[name];
	if (!page) throw new Error(`Unknown prerendered page: ${name}`);
	const { messages } = await getLocaleMessages(locale);
	i18n.loadAndActivate({ locale, messages });

	// Links only need a router to build their hrefs; nothing is loaded or navigated.
	const router = createRouter({
		routeTree: createRootRoute(),
		history: createMemoryHistory({ initialEntries: [page.path] }),
	});
	const dir = isRTL(locale) ? "rtl" : "ltr";

	const html = renderToString(
		<RouterContextProvider router={router}>
			<QueryClientProvider client={new QueryClient()}>
				<I18nProvider i18n={i18n}>
					<IconContext.Provider value={iconContextValue}>
						<ThemeProvider theme="system">
							<DirectionProvider direction={dir}>{page.render()}</DirectionProvider>
						</ThemeProvider>
					</IconContext.Provider>
				</I18nProvider>
			</QueryClientProvider>
		</RouterContextProvider>,
	);

	return { html, dir, ...page.meta() };
}
