import { Info } from 'lucide-react';

interface SimulationBannerProps {
  label?: string;
  message: string;
}

export function SimulationBanner({
  label = 'Educational Simulation',
  message,
}: SimulationBannerProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <div>
        <span className="mr-2 inline-block rounded-md bg-amber-200/80 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-900/70 dark:text-amber-200">
          {label}
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
