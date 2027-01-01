import { useEffect, useState } from "react";

/**
 * True when the visitor asked for no motion. The line then scrolls sideways by
 * hand, so the keyboard must reach it. True from the server too, so that holds
 * before the page's script runs.
 */
export function useStill() {
  const [still, setStill] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return still;
}
