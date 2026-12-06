import { useEffect } from "react";

let locks = 0;

export function useLockScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locks++;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      locks--;
      if (locks <= 0) {
        locks = 0;
        document.body.style.overflow = prev;
      }
    };
  }, [active]);
}
