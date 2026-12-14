import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getDashboardContext } from "@/lib/data/context";
import { getExecutiveOverview } from "@/lib/data/executive";
import type { RawSearchParams } from "@/lib/search-params";
import { MetricsSection } from "./MetricsSection";
import { IndicatorsSection } from "./IndicatorsSection";
import { DecisionsCard, UpcomingCard } from "./LeadershipSection";
import { ComplianceCard, ServicesCard, VulnerabilityCard } from "./OperationsSection";
import { PillarCard, ScoreHero, SummaryStrip } from "./ScoreSection";
import { ReportFooter, SourcesStrip } from "./SourcesSection";
import { TrendsSection } from "./TrendsSection";

/**
 * S01 Executive overview. Reading order follows the board conversation:
 * score → pillars → summary → nine metrics → trends → other risks → operations → decisions → sources.
 */
export async function ExecutiveOverview({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const ctx = await getDashboardContext(await searchParams);
  const vm = await getExecutiveOverview(ctx);
  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScoreHero vm={vm} />
          </div>
          <div className="lg:col-span-7">
            <PillarCard vm={vm} />
          </div>
        </div>
        <SummaryStrip vm={vm} />
      </div>
      <MetricsSection vm={vm} />
      <TrendsSection vm={vm} />
      <IndicatorsSection vm={vm} />
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <ServicesCard vm={vm} />
        <VulnerabilityCard vm={vm} />
        <ComplianceCard vm={vm} />
      </div>
      <div className="grid gap-5 lg:grid-cols-12">
        <DecisionsCard vm={vm} />
        <UpcomingCard vm={vm} />
      </div>
      <SourcesStrip vm={vm} />
      <ReportFooter vm={vm} />
      <ScrollToHash />
    </div>
  );
}
