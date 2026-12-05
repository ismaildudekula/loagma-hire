import { Clock3, UserCheck, UserRoundX, UsersRound } from "lucide-react";
import { DashboardError } from "@/components/dashboard/dashboard-error";
import { MetricCardsSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { MetricCard } from "@/components/dashboard/metric-card";
import type { DashboardSummary } from "@/types/dashboard";

type DashboardMetricsProps = {
  summary: DashboardSummary | undefined;
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function DashboardMetrics({
  summary,
  isPending,
  isError,
  onRetry,
}: DashboardMetricsProps) {
  if (isPending && !summary) {
    return <MetricCardsSkeleton />;
  }

  if (isError && !summary) {
    return (
      <DashboardError
        message="Dashboard metrics couldn’t be loaded."
        onRetry={onRetry}
      />
    );
  }

  if (!summary) {
    return null;
  }

  return (
    <section aria-label="Hiring metrics">
      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
        <MetricCard
          label="Total applications"
          value={summary.totalApplications}
          description="Applications for this position"
          icon={UsersRound}
          iconClassName="bg-brand-soft text-primary"
        />
        <MetricCard
          label="Under review"
          value={summary.underReview}
          description="In non-terminal stages"
          icon={Clock3}
          iconClassName="bg-brand-tertiary/30 text-foreground"
        />
        <MetricCard
          label="Hired"
          value={summary.hired}
          description="In the hired stage"
          icon={UserCheck}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <MetricCard
          label="Rejected"
          value={summary.rejected}
          description="In the rejected stage"
          icon={UserRoundX}
          iconClassName="bg-rose-50 text-rose-600"
        />
      </div>
    </section>
  );
}
