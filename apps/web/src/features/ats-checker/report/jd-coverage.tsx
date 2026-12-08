import type { JdMatchReport } from "@reactive-resume/resume/ats-pdf";
import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { Badge } from "@reactive-resume/ui/components/badge";
import { Button } from "@reactive-resume/ui/components/button";
import { Icon } from "@reactive-resume/ui/components/icon";

type JdCoverageProps = {
	jd: JdMatchReport;
};

/**
 * Keyword coverage, reported as a count rather than a percentage of anything.
 *
 * Deliberately kept apart from the score: how well a resume matches one posting's vocabulary is a
 * different question from whether software can read the file, and blending them would make both
 * numbers mean less.
 */
export function JdCoverage({ jd }: JdCoverageProps) {
	if (jd.totalTerms === 0) {
		return (
			<p className="rounded-md border border-dashed p-3 text-xs leading-normal text-ink-3">
				<Trans>
					No specific terms could be pulled out of that job description, so it may be mostly boilerplate. Paste the
					requirements section for a more useful comparison.
				</Trans>
			</p>
		);
	}

	const matched = jd.terms.filter((term) => term.resumeCount > 0);
	const missing = jd.terms.filter((term) => term.resumeCount === 0);

	return (
		<div className="space-y-3 rounded-md border bg-surface p-3">
			<div className="space-y-1">
				<p className="text-sm leading-none font-medium">
					<Trans>
						{jd.matchedCount} of {jd.totalTerms} terms found
					</Trans>
				</p>
				<p className="text-xs leading-normal text-ink-3">
					<Trans>Counted separately from the parse score. Coverage does not predict anything.</Trans>
				</p>
			</div>

			{missing.length > 0 && (
				<div className="space-y-1.5">
					<p className="text-xs font-medium text-ink-3">
						<Trans>Not in your resume</Trans>
					</p>
					<div className="flex flex-wrap gap-1.5">
						{missing.map((term) => (
							<Badge key={term.term} variant="outline" className="font-normal">
								{term.term}
							</Badge>
						))}
					</div>

					<div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
						<div className="flex items-start gap-2">
							<Icon name="sparkle" size={16} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
							<div className="space-y-1.5">
								<p className="text-xs font-semibold text-ink">
									<Trans>Missing {missing.length} target keywords? Auto-tailor your resume in 1 click.</Trans>
								</p>
								<p className="text-[11px] leading-relaxed text-ink-2">
									<Trans>
										Import your resume into DipperGo and let AI weave missing requirements into your bullets naturally.
										Includes 3 free AI credits on signup — pay-as-you-go packs from $4.99, no subscription.
									</Trans>
								</p>
								<div className="flex flex-wrap items-center gap-2 pt-1">
									<Button
										variant="primary"
										size="sm"
										nativeButton={false}
										render={<Link to="/auth/register" />}
										className="h-7 px-2.5 text-[11px]"
									>
										<Trans>Auto-Tailor with AI →</Trans>
									</Button>
									<a
										href="/#ai-credits"
										className="text-[11px] font-medium text-accent-text underline-offset-4 hover:underline"
									>
										<Trans>See pay-as-you-go packs</Trans>
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}

			{matched.length > 0 && (
				<div className="space-y-1.5">
					<p className="text-xs font-medium text-ink-3">
						<Trans>Already covered</Trans>
					</p>
					<div className="flex flex-wrap gap-1.5">
						{matched.map((term) => (
							<Badge key={term.term} variant="neutral" className="font-normal">
								{term.term}
							</Badge>
						))}
					</div>
				</div>
			)}

			{jd.stuffedTerms.length > 0 && (
				<p className="text-xs leading-normal text-ink-3">
					<Trans>
						Repeated far more often than the posting itself uses them: {jd.stuffedTerms.join(", ")}. Recruiters notice.
					</Trans>
				</p>
			)}

			{jd.documentHasHiddenText && (
				<p className="text-xs leading-normal text-ink-3">
					<Trans>This file contains text a reader cannot see, so some of these matches may be against it.</Trans>
				</p>
			)}
		</div>
	);
}
