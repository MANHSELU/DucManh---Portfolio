import { useLayoutEffect, useRef, useState } from "react";

export const clamp = value => Math.min(1, Math.max(0, value));
export const range = (value, from, to) => clamp((value - from) / (to - from));
export const smooth = x => x * x * (3 - 2 * x);

// Animate the layers, never the scrollbar. Each pose is a function of one
// normalized position, so a reverse scroll retraces exactly the same path.
export function useScrollStage(paint) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    const pin = el.firstElementChild;
    let frame, lastTime, start, distance, current, target, active;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = null;
      start = el.getBoundingClientRect().top + window.scrollY;
      distance = getComputedStyle(pin).position === "sticky" ? el.offsetHeight - pin.offsetHeight : 0;
      setPinned(distance > 0);
      current = distance > 0 ? clamp((scrollY - start) / distance) : 0;
      update();
    };
    function update() {
      const next = paint(el, current);
      if (next !== active) {
        active = next;
        setIndex(next);
      }
    }
    function animate(time) {
      const dt = Math.min(80, time - lastTime);
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-dt / 68));
      if (Math.abs(target - current) < .0006) current = target;
      update();
      frame = current !== target ? requestAnimationFrame(animate) : null;
    }
    function track() {
      if (distance <= 0) return;
      target = clamp((scrollY - start) / distance);
      if (frame == null && target !== current) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(el);
    observer.observe(pin);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", measure);
    };
  }, [paint]);

  function seek(value) {
    const el = ref.current;
    const distance = el.offsetHeight - el.firstElementChild.offsetHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + distance * clamp(value) });
  }

  return { ref, index, pinned, seek };
}
