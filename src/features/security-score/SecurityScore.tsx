import { getDashboardContext } from "@/lib/data/context";
import { getSecurityScore } from "@/lib/data/security-score";
import type { RawSearchParams } from "@/lib/search-params";
import { ActionsCard, BenchmarkCard, BuildTable, HistoryCard, MethodologyCard, ScoreHeroCard } from "./ScoreSections";

/** S02 Consltek Security Score: what the score is, how it's built, what would raise it, how it compares. */
export async function SecurityScore({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const ctx = await getDashboardContext(await searchParams);
  const vm = await getSecurityScore(ctx);
  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <ScoreHeroCard vm={vm} />
        </div>
        <div className="xl:col-span-5">
          <HistoryCard vm={vm} />
        </div>
      </div>
      <BuildTable vm={vm} />
      <div className="grid gap-5 lg:grid-cols-2">
        <ActionsCard vm={vm} />
        <BenchmarkCard vm={vm} />
      </div>
      <MethodologyCard vm={vm} />
    </div>
  );
}
