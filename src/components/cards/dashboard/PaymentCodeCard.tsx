import { motion } from "framer-motion";
import { AnimatedNumber } from "../live/AnimatedNumber";
import { StaggerItem } from "../live/StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface PaymentCodeCardProps {
  amount?: number;
  name?: string;
  date?: string;
  delay?: number;
  tier?: "signature" | "quiet";
  className?: string;
}

/**
 * Small "payment approved" receipt card, used in the hero dashboard cluster.
 *
 * INPUT  — `amount`/`name`/`date` (required-ish, each defaulted): a single
 *          settled payment, static by design — there's no live stream to attach,
 *          just plain values for one receipt.
 * OUTPUT — a glass receipt card with an entrance checkmark pulse; it renders
 *          only, no emitted events.
 */
export function PaymentCodeCard({
  amount = 128.12,
  name = "Edward Collins",
  date = "Today, 10:36",
  delay = 0,
  tier,
  className,
}: PaymentCodeCardProps) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("");

  return (
    <GlassCard delay={delay} tier={tier} cutCorner className={cn("w-[230px]", className)}>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <StaggerItem>
            <p className="text-xs font-medium text-white/50 light:text-black/50">Payment Code</p>
          </StaggerItem>
          <motion.span
            initial={{ scale: 0, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ delay: delay + (tier === "signature" ? 1.4 : 0.5), type: "spring", stiffness: 260, damping: 14 }}
            className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-[10px] text-emerald-300"
          >
            ✓
          </motion.span>
        </div>
        <StaggerItem>
          <AnimatedNumber
            value={amount}
            format={(n) => `$${n.toFixed(2)}`}
            className="mt-1 block text-2xl font-light text-white light:text-[#15140f]"
          />
        </StaggerItem>
        <StaggerItem>
          <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3 light:border-black/10">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-violet)] to-[var(--color-coral)] text-[11px] font-medium text-white">
              {initials}
            </div>
            <div className="text-left">
              <p className="text-xs text-white light:text-[#15140f]">{name}</p>
              <p className="text-[10px] text-white/40 light:text-black/40">{date}</p>
            </div>
          </div>
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
