import { env } from "@reactive-resume/env/server";
import { isAppSectionPath } from "@reactive-resume/utils/app-paths";

// Host and port: in development both domains can be localhost on different ports.
const aliasHost = env.APP_ALIAS_URL ? new URL(env.APP_ALIAS_URL).host : undefined;
const appUrlParsed = new URL(env.APP_URL);
const appOrigin = appUrlParsed.origin;
const appHost = appUrlParsed.host;
const appIsHttps = appUrlParsed.protocol === "https:";

const isIpHost = (host: string) => /^(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?$/.test(host) || host.startsWith("[");

const defaultWwwAlias =
	!appHost.startsWith("www.") && appHost.includes(".") && !isIpHost(appHost) ? `www.${appHost}` : undefined;
const defaultApexAlias = appHost.startsWith("www.") && !isIpHost(appHost) ? appHost.slice(4) : undefined;

const canonicalHostAliases = new Set<string>([defaultWwwAlias, defaultApexAlias].filter(Boolean) as string[]);

/**
 * The same path and query on `APP_URL`. Joined as text, not resolved as a URL: a path such as `//evil.example` would
 * otherwise replace the host and make the redirect an open one.
 */
export const onAppDomain = (url: URL) => `${appOrigin}${url.pathname}${url.search}`;

/**
 * The www/apex counterpart always 301-redirects to `APP_URL` so search engines consolidate authority on one canonical
 * hostname. A separate `APP_ALIAS_URL` (e.g. a short resume link domain) serves public pages itself and only redirects
 * signed-in app sections (`/auth`, `/dashboard`, `/builder`, etc.) to `APP_URL`.
 */
export function handleAlias(request: Request): Response | null {
	const url = new URL(request.url);
	if (canonicalHostAliases.has(url.host)) {
		return Response.redirect(onAppDomain(url), 301);
	}
	if (appIsHttps && url.host === appHost) {
		const cfScheme = request.headers
			.get("cf-visitor")
			?.match(/"scheme"\s*:\s*"(https?)"/i)?.[1]
			?.toLowerCase();
		const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
		if ((cfScheme ?? forwardedProto) === "http") {
			return Response.redirect(onAppDomain(url), 301);
		}
	}
	if (aliasHost && url.host === aliasHost && isAppSectionPath(url.pathname)) {
		return Response.redirect(onAppDomain(url), 301);
	}
	return null;
}
