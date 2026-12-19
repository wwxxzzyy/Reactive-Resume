import { createFileRoute } from "@tanstack/react-router";
import { getKeywordScannerMeta, KeywordScannerPage } from "@/features/keyword-scanner/page";

export const Route = createFileRoute("/_home/resume-keyword-scanner")({
	component: KeywordScannerPage,
	head: () => {
		const { title, description } = getKeywordScannerMeta();
		return { meta: [{ title }, { name: "description", content: description }] };
	},
});
