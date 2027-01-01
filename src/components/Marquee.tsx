import { cn } from "@/lib/utils";

// The pause button shared by the two moving lines on the home page: the client
// logos (P80) and the AI Stack line (P81).
export function MarqueeButton({
  paused,
  onToggle,
  labels,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  labels: { pause: string; play: string };
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cn(
        "marquee-pause grid size-11 shrink-0 cursor-pointer place-items-center rounded-full",
        className,
      )}
      aria-label={paused ? labels.play : labels.pause}
      onClick={onToggle}
    >
      <svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden="true">
        <path d={paused ? "M3 1l11 7-11 7z" : "M3 2h4v12H3zM9 2h4v12H9z"} />
      </svg>
    </button>
  );
}
