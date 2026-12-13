import { useEffect, useRef } from "react";

export function usePauseOffscreen() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute("data-off", !entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}
