import { createFileRoute, notFound } from "@tanstack/react-router";
import { RESUME_ROLE_EXAMPLES } from "@/features/examples/data";
import { ResumeExamplesPage } from "@/features/examples/page";

export const Route = createFileRoute("/_home/resume-examples_/$role")({
	loader: ({ params }) => {
		const role = RESUME_ROLE_EXAMPLES.find((item) => item.id === params.role);
		if (!role) throw notFound();
		return { role };
	},
	head: ({ loaderData }) => {
		const role = loaderData?.role;
		const title = role
			? `${role.shortTitle} ATS Resume Example, Keywords & Free Template | DipperGo`
			: "Free ATS Resume Examples & Templates by Role (2026) | DipperGo";
		const description = role
			? `Free ${role.shortTitle} ATS resume example (${role.salaryRange}). Proven STAR bullets, top ATS keywords (${role.keywords.slice(0, 5).join(", ")}), and free vector PDF & Word DOCX export.`
			: "Recruiter-approved ATS resume examples with free PDF & Word downloads.";
		return { meta: [{ title }, { name: "description", content: description }] };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { role } = Route.useLoaderData();
	return <ResumeExamplesPage initialRoleId={role.id} />;
}
