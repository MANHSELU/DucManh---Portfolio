import s from "./Orbit.module.css";

// The light and rings around a subject. With children, a front arc passes over them.
export default function Orbit({ children }) {
  return <>
    <span className={s.light} aria-hidden="true"/>
    <img className={s.orbits} src="/orbit.svg" alt=""/>
    {children}
    {children && <img className={s.arc} src="/orbit-front.svg" alt=""/>}
  </>;
}
