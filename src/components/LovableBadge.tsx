import { LOVABLE_PROFILE_URL } from "@/lib/lovable";

// The official "Lovable Expert 2026" badge (short version) exactly as issued: the light file on
// light surfaces, the dark file on dark ones. The caller sets the height; the width follows
// (354x128). It links to our page in the Lovable partner directory, which proves it.
export function LovableBadge({ className = "h-10" }: { className?: string }) {
  return (
    <a
      href={LOVABLE_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`shrink-0 ${className}`}
    >
      <img
        src="/images/badges/lovable-expert-2026-on-light.svg"
        alt="Lovable Expert 2026"
        width={354}
        height={128}
        className="block h-full w-auto dark:hidden"
      />
      <img
        src="/images/badges/lovable-expert-2026-on-dark.svg"
        alt="Lovable Expert 2026"
        width={354}
        height={128}
        className="hidden h-full w-auto dark:block"
      />
    </a>
  );
}
