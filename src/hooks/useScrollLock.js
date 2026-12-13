import { useEffect } from "react";

let holders = 0;

export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;
    holders += 1;
    document.documentElement.style.overflow = "hidden";
    return () => {
      holders -= 1;
      if (holders === 0) document.documentElement.style.overflow = "";
    };
  }, [active]);
}
