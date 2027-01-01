import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Alert } from "../../components/ui-kit/feedback/Alert/Alert";
import { ProgressBar } from "../../components/ui-kit/feedback/ProgressBar/ProgressBar";
import { ProgressCircle } from "../../components/ui-kit/feedback/ProgressCircle/ProgressCircle";
import { Meter } from "../../components/ui-kit/feedback/Meter/Meter";
import { Spinner } from "../../components/ui-kit/feedback/Spinner/Spinner";
import { Skeleton } from "../../components/ui-kit/feedback/Skeleton/Skeleton";

export function FeedbackPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <UiKitPageShell>
      <SectionHeading title="Feedback" description="Alert, ProgressBar, ProgressCircle, Meter, Spinner, Skeleton." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Alert" description="Persistent inline banner, role=alert.">
          {!dismissed ? (
            <Alert tone="warning" title="Heads up" onDismiss={() => setDismissed(true)}>
              Your trial ends in 3 days.
            </Alert>
          ) : (
            <button onClick={() => setDismissed(false)} className="text-sm text-[var(--color-amber)]">
              Restore alert
            </button>
          )}
        </Card>
        <Card name="ProgressBar" description="Task completion, 0 to 100.">
          <ProgressBar value={62} label="Uploading" className="w-full" />
        </Card>
        <Card name="ProgressCircle" description="Same idea, ring form.">
          <ProgressCircle value={62} />
        </Card>
        <Card name="Meter" description="A measurement against a danger threshold (not task completion).">
          <Meter value={82} dangerAt={80} label="Disk usage" className="w-full" />
        </Card>
        <Card name="Spinner" description="CSS-keyframe spin, not framer-motion Infinity.">
          <Spinner />
        </Card>
        <Card name="Skeleton" description="Shimmering placeholder while content loads.">
          <div className="flex w-full flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </Card>
      </div>
    </UiKitPageShell>
  );
}
