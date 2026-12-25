import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n";

// Arrows follow the reading direction (DESIGN.md, section 8): "forward"
// points left in Arabic and right in English, "back" points the other way.
export function DirArrow({ to = "forward", size = 16 }: { to?: "forward" | "back"; size?: number }) {
  const arabic = useLocale() === "ar";
  const pointsLeft = to === "forward" ? arabic : !arabic;
  const Icon = pointsLeft ? ArrowLeft : ArrowRight;
  return <Icon size={size} aria-hidden="true" />;
}
