import { FloatCard } from "../../cards/FloatCard/FloatCard";
import { BarChart1C1, Receipt1C1 } from "../../cards/dashboard";
import { Feed1C1 } from "../../cards/live/Feed1C1";
import { Sparkline1C1 } from "../../cards/live/Sparkline1C1";
import { useLiveSeries } from "../../../lib/useLiveValue";
import { generateTransactionEntry, seedTransactions, investmentSeedAmount, investmentSeriesOptions } from "../../../lib/demoPresets";
import { cn } from "../../../lib/cn";

export interface FloatingDashboardClusterProps {
  className?: string;
}

/**
 * The overlapping "dashboard mockups peeking in from the edges" motif used
 * behind the hero and the second CTA banner.
 */
export function FloatingDashboardCluster({ className }: FloatingDashboardClusterProps) {
  const investment = useLiveSeries(investmentSeedAmount, investmentSeriesOptions);

  return (
    <div className={cn("pointer-events-none absolute inset-0 hidden lg:block", className)}>
      <FloatCard delay={0.1} className="absolute bottom-[2%] left-[2%] -rotate-6">
        <BarChart1C1 delay={0} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.3} amplitude={8} className="absolute bottom-[16%] left-[20%] rotate-3">
        <Feed1C1 title="Recent Transactions" initialEntries={seedTransactions} generateEntry={generateTransactionEntry} intervalMs={3400} maxItems={2} delay={0.15} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.2} className="absolute bottom-[14%] right-[6%] rotate-3">
        <Receipt1C1 delay={0.1} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.4} amplitude={12} className="absolute bottom-[-10%] right-[18%] -rotate-3">
        <Sparkline1C1 label="Investment Growth" series={investment} format={(n) => `$${(n / 1000).toFixed(0)}K`} width={280} delay={0.25} />
      </FloatCard>
    </div>
  );
}
