import { useEffect, useRef, useState } from "react";
import { copy, localized } from "../data/i18n.js";
import { useScrollLock } from "../hooks/useScrollLock.js";
import Icon from "./Icon.jsx";
import s from "./Portfolio.module.css";

export default function ProjectDetails({ project, close, language }) {
  const dialog = useRef(null);
  const [image, setImage] = useState(0);
  useScrollLock(true);
  const t = copy[language];
  const name = localized(project.name, language);
  const step = delta => setImage(i => (i + delta + project.images.length) % project.images.length);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  return <dialog className={s.dialog} ref={dialog} aria-label={name} onCancel={close}
    onClick={event => { if (event.target === event.currentTarget) close(); }}
    onKeyDown={event => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }}>
    <div className={s.detail}>
      <div className={s.dialogHeader}>
        <h2>{name}</h2>
        <button type="button" onClick={close} aria-label={t.close}><Icon name="close" /></button>
      </div>
      <h3 className={s.first}>{t.aboutProject}</h3>
      <p>{localized(project.purpose, language)}</p>
      <p>{localized(project.summary, language)}</p>
      <h3>{t.benefitsTitle}</h3>
      <ul>{localized(project.benefits, language).map(item => <li key={item}>{item}</li>)}</ul>
      <h3>{t.gallery}</h3>
      <img className={s.screenshot} src={project.images[image]} alt={t.screenshotAlt(name, image+1)} />
      <div className={s.thumbs}>
        {project.images.map((src, i) => <button key={src} aria-pressed={i === image}
          onClick={() => setImage(i)} aria-label={t.screenshotAlt(name, i+1)}>
          <img src={src} alt=""/>
        </button>)}
      </div>
      <h3>{t.role}</h3>
      <p>{localized(project.role, language)}</p>
      <h3>{t.features}</h3>
      <ul>{localized(project.features, language).map(item => <li key={item}>{item}</li>)}</ul>
      <h3>{t.techStack}</h3>
      <p>{project.stack.join("  ·  ")}</p>
    </div>
  </dialog>;
}
