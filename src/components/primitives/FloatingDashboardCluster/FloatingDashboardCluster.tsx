import { FloatCard } from "../../cards/FloatCard/FloatCard";
import {
  BalanceCard,
  PaymentCodeCard,
  InvestmentGrowthCard,
  TransactionListCard,
} from "../../cards/dashboard";
import { cn } from "../../../lib/cn";

export interface FloatingDashboardClusterProps {
  className?: string;
}

/**
 * The overlapping "dashboard mockups peeking in from the edges" motif used
 * behind the hero and the second CTA banner.
 */
export function FloatingDashboardCluster({ className }: FloatingDashboardClusterProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 hidden lg:block", className)}>
      <FloatCard delay={0.1} className="absolute bottom-[2%] left-[2%] -rotate-6">
        <BalanceCard delay={0} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.3} amplitude={8} className="absolute bottom-[16%] left-[20%] rotate-3">
        <TransactionListCard delay={0.15} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.2} className="absolute bottom-[14%] right-[6%] rotate-3">
        <PaymentCodeCard delay={0.1} tier="signature" />
      </FloatCard>

      <FloatCard delay={0.4} amplitude={12} className="absolute bottom-[-10%] right-[18%] -rotate-3">
        <InvestmentGrowthCard delay={0.25} tier="signature" />
      </FloatCard>
    </div>
  );
}
