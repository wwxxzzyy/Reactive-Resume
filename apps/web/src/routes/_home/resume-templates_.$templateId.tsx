import type { PrimaryTemplate } from "@reactive-resume/schema/templates";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { primaryTemplates } from "@reactive-resume/schema/templates";
import { getTemplateDetailMeta, TemplateDetailPage } from "@/features/templates/detail";

const isPrimaryTemplate = (value: string): value is PrimaryTemplate =>
	(primaryTemplates as readonly string[]).includes(value);

export const Route = createFileRoute("/_home/resume-templates_/$templateId")({
	loader: ({ params }) => {
		if (!isPrimaryTemplate(params.templateId)) throw notFound();
		return { templateId: params.templateId };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [] };
		const { title, description } = getTemplateDetailMeta(loaderData.templateId);
		return { meta: [{ title }, { name: "description", content: description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { session } = Route.useRouteContext();
	const { templateId } = Route.useLoaderData();

	return <TemplateDetailPage templateId={templateId} signedIn={Boolean(session)} />;
}
