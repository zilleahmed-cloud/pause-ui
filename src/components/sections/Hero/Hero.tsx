import { motion } from "framer-motion";
import { GlowField } from "../../primitives/GlowField/GlowField";
import { CircuitLines } from "../../primitives/CircuitLines/CircuitLines";
import { EmailCaptureForm } from "../../primitives/EmailCaptureForm/EmailCaptureForm";
import { FloatingDashboardCluster } from "../../primitives/FloatingDashboardCluster/FloatingDashboardCluster";
import { cn } from "../../../lib/cn";

export interface HeroProps {
  eyebrow?: string;
  titleLines?: string[];
  description?: string;
  className?: string;
}

/** Full-bleed hero: glow backdrop, circuit decoration, headline, email capture, floating dashboard cards. */
export function Hero({
  titleLines = ["Explore the reality", "of finance management"],
  description = "Say goodbye to complexity and hello to simplicity as this platform transforms the way you manage your finance.",
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-[720px] flex-col overflow-hidden pb-24 pt-16 text-center md:min-h-[860px]",
        className,
      )}
    >
      <GlowField tone="violet" />
      <CircuitLines side="left" />
      <CircuitLines side="right" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[length:var(--font-size-heading)] font-thin leading-[1.1] tracking-[-0.02em] text-white light:text-[#15140f]"
        >
          {titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-xl text-[length:var(--font-size-body)] text-white/60 light:text-black/55"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 w-full max-w-[491px]"
        >
          <EmailCaptureForm />
        </motion.div>
      </div>

      <FloatingDashboardCluster />
    </section>
  );
}
