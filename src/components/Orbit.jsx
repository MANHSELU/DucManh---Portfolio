import { usePauseOffscreen } from "../hooks/usePauseOffscreen.js";
import s from "./Orbit.module.css";

// The light and rings around a subject. With children, a front arc passes over them.
// Everything that moves is its own layer and only ever transformed, so nothing repaints.
export default function Orbit({ children }) {
  const orbits = usePauseOffscreen();
  return <>
    <span className={s.light} data-drift="light" aria-hidden="true"/>
    <div ref={orbits} className={s.orbits} aria-hidden="true">
      <div className={s.drift} data-drift="rings">
        <img src="/orbit.svg" alt=""/>
        <img className={s.dial} src="/orbit-dial.svg" alt=""/>
        <span className={s.ellipse}><i className={s.trail}/></span>
      </div>
    </div>
    {children}
    {children && <div className={s.arc} aria-hidden="true">
      <div className={s.drift} data-drift="rings">
        <img src="/orbit-front.svg" alt=""/>
        <span className={`${s.ellipse} ${s.front}`}><i className={s.spark}><b/></i></span>
      </div>
    </div>}
  </>;
}

// Written straight onto the layers: a CSS variable on the frame would restyle everything inside it.
export function followPointer(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const leaving = event.type === "pointerleave";
  const x = leaving ? 0 : event.clientX / window.innerWidth - .5;
  const y = leaving ? 0 : event.clientY / window.innerHeight - .5;
  for (const layer of event.currentTarget.querySelectorAll("[data-drift]")) {
    const light = layer.dataset.drift === "light";
    layer.style.translate = light ? `${x * 6}% ${y * 7}%` : `${x * 4}% ${y * 4}%`;
    if (!light) layer.style.rotate = `${x * 5}deg`;
  }
}
