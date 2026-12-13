import s from "./Orbit.module.css";

export default function Orbit({ children }) {
  return <>
    <span className={s.light} aria-hidden="true"/>
    <svg aria-hidden="true" className={s.orbits} viewBox="-400 -400 800 800" fill="none" stroke="white">
      <g className={s.dial}>
        <circle r="249" strokeOpacity=".28"/>
        <circle r="264" strokeDasharray="1 7" strokeWidth="5" strokeOpacity=".44"/>
        <circle r="304" strokeOpacity=".12"/>
        <circle r="304" strokeDasharray="110 1800" strokeDashoffset="-1160"/>
        <circle cy="-304" r="4" fill="white"/>
        <circle cx="-249" r="3" fill="white"/>
      </g>
      <g transform="rotate(-28)">
        <ellipse rx="366" ry="138" strokeOpacity=".46"/>
        <ellipse className={s.trail} rx="366" ry="138" pathLength="100" strokeWidth="1.8" strokeDasharray="8 92"/>
        <circle cx="366" r="4" fill="white"/>
        <circle cx="366" r="10" strokeOpacity=".4"/>
      </g>
    </svg>
    {children}
    {children && <svg aria-hidden="true" className={s.arc} viewBox="-400 -400 800 800" fill="none" stroke="white">
      <g transform="rotate(-28)">
        <path d="M-366 0 A366 138 0 0 0 366 0" strokeOpacity=".33"/>
        <path className={s.spark} d="M-366 0 A366 138 0 0 0 366 0" pathLength="100" strokeWidth="2" strokeLinecap="round" strokeDasharray=".28 110"/>
      </g>
    </svg>}
  </>;
}

export function followPointer(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const frame = event.currentTarget;
  const x = event.type === "pointerleave" ? 0 : event.clientX / window.innerWidth - .5;
  const y = event.type === "pointerleave" ? 0 : event.clientY / window.innerHeight - .5;
  frame.style.setProperty("--x", x);
  frame.style.setProperty("--y", y);
}
