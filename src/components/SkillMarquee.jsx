import { useState } from "react";
import { DiJava, DiMsqlServer } from "react-icons/di";
import {
  SiClaude, SiCss3, SiGit, SiGithub, SiHtml5, SiJavascript, SiJira, SiMysql,
  SiNodedotjs, SiPostgresql, SiPostman, SiReact, SiSequelize, SiSpringboot,
} from "react-icons/si";
import { skillGroups } from "../data/skills.js";
import { usePauseOffscreen } from "../hooks/usePauseOffscreen.js";
import s from "./SkillMarquee.module.css";

const marks = {
  JavaScript: [SiJavascript, "#f7df1e"],
  Java: [DiJava, "#007396"],
  HTML: [SiHtml5, "#e34f26"],
  CSS: [SiCss3, "#1572b6"],
  "React JS": [SiReact, "#00a9d5"],
  "Node.js": [SiNodedotjs, "#43853d"],
  "Spring Boot": [SiSpringboot, "#609f2e"],
  Sequelize: [SiSequelize, "#3288d4"],
  MySQL: [SiMysql, "#00618a"],
  PostgreSQL: [SiPostgresql, "#336791"],
  "SQL Server": [DiMsqlServer, "#cc2927"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#f3f4f4"],
  Postman: [SiPostman, "#ff6c37"],
  Jira: [SiJira, "#0052cc"],
  Claude: [SiClaude, "#cc674c"],
};

const items = skillGroups.flatMap(group => group.items);

function LogoRow({ items }) {
  return <div className={s.row}>
    {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 || undefined}>
      {items.map(name => {
        const [Logo, color] = marks[name] ?? [];
        return <li key={name} style={{ "--brand": color }}>
          {Logo && <Logo aria-hidden="true" focusable="false"/>}
          {name}
        </li>;
      })}
    </ul>)}
  </div>;
}

export default function SkillMarquee({ language }) {
  const [paused, setPaused] = useState(false);
  const bands = usePauseOffscreen();
  const vi = language === "vi";
  const pauseLabel = vi ? "Tạm dừng" : "Pause";
  const resumeLabel = vi ? "Tiếp tục" : "Resume";

  return <>
    <div className={s.heading}>
      <button type="button" onClick={() => setPaused(value => !value)}
        aria-label={paused ? resumeLabel : pauseLabel} title={paused ? resumeLabel : pauseLabel}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M5 2 L18 10 L5 18 Z" : "M4 3 H8 V17 H4 Z M12 3 H16 V17 H12 Z"}/>
        </svg>
      </button>
    </div>
    <div ref={bands} className={s.bands} data-paused={paused || undefined}>
      <LogoRow items={items}/>
    </div>
  </>;
}
