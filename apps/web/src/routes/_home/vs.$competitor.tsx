import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCompetitorComparison } from "@/features/compare/data";
import { CompetitorComparisonPage } from "@/features/compare/page";

export const Route = createFileRoute("/_home/vs/$competitor")({
	loader: ({ params }) => {
		const comparison = getCompetitorComparison(params.competitor);
		if (!comparison) throw notFound();
		return { comparison };
	},
	head: ({ loaderData }) => {
		const comparison = loaderData?.comparison;
		const title = comparison?.metaTitle ?? "DipperGo vs. Paid Resume Builders | DipperGo";
		const description =
			comparison?.metaDescription ??
			"Compare DipperGo with paid resume builders. 100% free vector PDF & Word DOCX downloads with zero paywalls.";
		return { meta: [{ title }, { name: "description", content: description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { comparison } = Route.useLoaderData();
	return <CompetitorComparisonPage comparison={comparison} />;
}
