import { createFileRoute, notFound } from "@tanstack/react-router";
import { AtsSystemPage } from "@/features/ats-checker/system-page";
import { getAtsSystem } from "@/features/ats-checker/systems";

export const Route = createFileRoute("/_home/ats-checker_/$system")({
	loader: ({ params }) => {
		const system = getAtsSystem(params.system);
		if (!system) throw notFound();
		return { system };
	},
	head: ({ loaderData }) => {
		const system = loaderData?.system;
		if (!system) return { meta: [] };
		return { meta: [{ title: system.title }, { name: "description", content: system.description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { session } = Route.useRouteContext();
	const { system } = Route.useLoaderData();

	return <AtsSystemPage system={system} signedIn={Boolean(session)} />;
}
