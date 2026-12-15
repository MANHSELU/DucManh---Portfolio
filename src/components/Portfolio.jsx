import { useState } from "react";
import { useLanguageStore } from "../store/useLanguageStore.js";
import { range, smooth, useScrollStage } from "../hooks/useScrollStage.js";
import { copy, localized } from "../data/i18n.js";
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import SkillMarquee from "./SkillMarquee.jsx";
import { processSteps } from "../data/process.js";
import Orbit, { followPointer } from "./Orbit.jsx";
import Icon from "./Icon.jsx";
import CopyButton from "./CopyButton.jsx";
import s from "./Portfolio.module.css";
import ProjectDetails from "./ProjectDetails.jsx";
import { useRoomStore } from "../store/useRoomStore.js";

function Label({ children, index }) {
  return <div className="chapter">{index} <span/>{children}</div>;
}

// One frame per project, then a closing frame that leads to the 3D archive.
function drawWork(el, progress) {
  const count = projects.length;
  let change = 0;
  for (let i = 0; i < count; i++) change += smooth(range((progress - i / count) * count, .2, .8));
  const cases = el.querySelector("[data-cases]");
  cases.style.setProperty("--change", change.toFixed(3));
  cases.style.setProperty("--lift", Math.sin((change % 1) * Math.PI).toFixed(3));
  el.querySelector("[data-track]").style.setProperty("--distance", progress.toFixed(3));
  return Math.round(change);
}

function Work({ language, open }) {
  const stage = useScrollStage(drawWork);
  const vi = language === "vi";
  const setExploring = useRoomStore(state => state.setExploring);

  return <section id="du-an" ref={stage.ref} className={s.work}>
    <div className={s.pin} onPointerMove={followPointer} onPointerLeave={followPointer}>
      <div className={s.bar}>
        <h2 className="chapter">02 <span/>{vi ? "Dự án chọn lọc" : "Selected work"}</h2>
        {stage.pinned && <div className={s.tabs}>
          {projects.map((project, i) =>
            <button key={project.id} onClick={() => stage.seek(i / projects.length)} aria-pressed={stage.index === i}>
              0{i+1} / {localized(project.name, language).split(" · ")[0]}
            </button>)}
        </div>}
      </div>
      <div className={s.cases} data-cases="">
        {projects.map((project, i) => {
          const name = localized(project.name,language).split(" · ")[0];
          return <article key={project.id} style={{ "--i": i }} inert={stage.pinned && stage.index !== i ? "" : undefined}>
            <div className={s.description}>
              <h3>{name}</h3>
              <p className={s.headline}>{localized(project.headline, language)}</p>
              <p>{localized(project.summary, language)}</p>
              <p><strong>{vi ? "Vai trò trong dự án" : "Role in the project"}</strong> {localized(project.role, language)}</p>
              <div className={s.tech}>{project.stack.slice(0, 3).join(" · ")}<span> · {project.stack.slice(3).join(" · ")}</span></div>
              <button className={s.action} aria-label={(vi ? "Xem chi tiết " : "View details for ") + name}
                onClick={() => open(project)} aria-haspopup="dialog">
                {vi ? "Xem chi tiết" : "View details"}<Icon name="external" size={18}/>
              </button>
            </div>
            <div className={s.visual}>
              <div className={s.halo}><Orbit/></div>
              <button type="button" className={s.gallery} onClick={() => open(project)} aria-haspopup="dialog"
                aria-label={copy[language].screenshotAlt(name, 1)}>
                <span className={s.deck}>
                  {[4, 2, 0].map(n => <img key={n} loading="lazy" decoding="async" src={project.images[n]} alt=""/>)}
                </span>
              </button>
            </div>
          </article>;
        })}
        <article className={s.more} style={{ "--i": projects.length }}
          inert={stage.pinned && stage.index !== projects.length ? "" : undefined}>
          <h3>{vi ? "Còn nhiều hơn thế." : "There is more."}</h3>
          <p>{vi ? "Mỗi dự án là một hành tinh." : "Every project is a planet."}</p>
          <button type="button" onClick={() => setExploring(true)}
            onPointerEnter={() => import("../scene/Experience.jsx")} onFocus={() => import("../scene/Experience.jsx")}>
            <Icon name="cube"/>{vi ? "Xem tất cả dự án" : "See all projects"}<Icon name="external" size={18}/>
          </button>
        </article>
      </div>
      <div className={s.track} data-track="" aria-hidden="true">01<i/>0{projects.length + 1}</div>
    </div>
  </section>;
}

function drawProcess(el, progress) {
  const step = progress * processSteps.length;
  el.querySelector("[data-counter]")?.style.setProperty("--process-progress", progress.toFixed(3));
  return Math.min(Math.floor(step), processSteps.length - 1);
}

function Process({ language }) {
  const stage = useScrollStage(drawProcess);
  return <section id="quy-trinh" className={s.process} ref={stage.ref}>
    <div className={s.pin} onPointerMove={followPointer} onPointerLeave={followPointer}>
      <div className={s.bar}>
        <h2 className="chapter">03 <span/>{copy[language].process}</h2>
        {stage.pinned && <span className={s.counter} data-counter="" aria-hidden="true">
          0{stage.index + 1} <i/> 0{processSteps.length}
        </span>}
      </div>
      <div className={s.flow}>
        <div className={s.steps}>
          {processSteps.map(({ key, title, detail }, i) => {
            const state = i === stage.index ? "current" : i < stage.index ? "past" : "next";
            const name = localized(key, language);
            return <article className={s.step} key={key.en} data-state={stage.pinned ? state : undefined}>
              <span className={s.number}>0{i+1}</span>
              <h3>{name}</h3>
              <p className={s.lead}>{localized(title, language)}</p>
              <p>{localized(detail, language)}</p>
            </article>;
          })}
        </div>
        {stage.pinned && <div className={s.compass} style={{ "--step": stage.index }}>
          <div className={s.glow}><Orbit/></div>
          <span className={s.big} aria-hidden="true">0{stage.index + 1}</span>
          {processSteps.map(({ key }, i) => <span className={s.arm} style={{ "--i": i }} key={key.en}>
            <button type="button" className={s.node} aria-current={stage.index === i ? "step" : undefined}
              aria-label={localized(key, language)} title={localized(key, language)}
              onClick={() => stage.seek((i+.5) / processSteps.length)}>0{i+1}</button>
          </span>)}
        </div>}
      </div>
    </div>
  </section>;
}

export default function Portfolio() {
  const language = useLanguageStore(state => state.language);
  const [activeProject, setProject] = useState(null);
  const vi = language === "vi";
  const t = copy[language];

  return (
    <div className={s.portfolio}>
      <Work language={language} open={setProject} />
      {activeProject && <ProjectDetails project={activeProject} language={language} close={() => setProject(null)}/>}
      <Process language={language} />

      <section className={s.skills} id="ky-nang">
        <h2 className="chapter">04 <span/>{vi ? "Kỹ năng & công cụ" : "Skills & tools"}</h2>
        <SkillMarquee language={language}/>
      </section>

      <footer className={s.contact} id="lien-he">
        <img loading="lazy" src="/photos/scene-7.webp" alt=""/>
        <Label index="05">{t.contact}</Label>
        <h2>{vi ? "Cùng làm việc nhé." : "Let’s work together."}</h2>
        <div className={s.email}>
          <a href={"mailto:" + profile.email}>{profile.email}<Icon name="external" size={24}/></a>
          <CopyButton text={profile.email} />
        </div>
        <div className={s.bottom}>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a target="_blank" rel="noreferrer" href={profile.github}>GitHub <Icon name="external" size={14}/></a>
          <a target="_blank" rel="noreferrer" href={profile.facebook}>Facebook <Icon name="external" size={14}/></a>
          <a href="#top" aria-label={t.home}><Icon name="down" /></a>
        </div>
      </footer>
    </div>
  );
}
