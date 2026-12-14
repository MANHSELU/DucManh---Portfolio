import { copy, localized } from "../data/i18n.js";
import { profile } from "../data/profile.js";
import { useLanguageStore } from "../store/useLanguageStore.js";
import { range, smooth, useScrollStage } from "../hooks/useScrollStage.js";
import Icon from "./Icon.jsx";
import s from "./Intro.module.css";
import Orbit, { followPointer } from "./Orbit.jsx";

const profilePortrait = "/photos/portrait-profile-cut.webp";

function Portrait({ secondary = false }) {
  return <div className={secondary ? s.secondary : s.subject}>
    <Orbit>
      {secondary ? <img src={profilePortrait} alt=""/> :
        <img src="/photos/portrait-main-cut.webp" alt="" fetchPriority="high"/>}
    </Orbit>
  </div>;
}

function drawPortrait(el, progress) {
  const move = smooth(range(progress, 0, .77));
  const unpack = smooth(range(progress, .12, .51)) * (1 - smooth(range(progress, .54, .9)));
  el.style.setProperty("--move", move);
  el.style.setProperty("--split", unpack);
  el.style.setProperty("--leave", smooth(range(progress, .03, .39)));
  el.style.setProperty("--enter", smooth(range(progress, .47, .85)));
  el.style.setProperty("--copy", smooth(range(progress, .35, .70)));
  return progress >= .46 ? 1 : 0;
}

export default function Intro() {
  const language = useLanguageStore(state => state.language);
  const vi = language === "vi";
  const stage = useScrollStage(drawPortrait);

  return (
    <div ref={stage.ref} className={s.sequence}>
      <div className={s.pin} onPointerMove={followPointer} onPointerLeave={followPointer}>
        <section className={s.cover} aria-label={profile.name} inert={stage.pinned && stage.index === 1 ? "" : undefined}>
          <div className={s.intro}>
            <div className={s.location}><i />{localized(profile.location, language)}</div>
            <h1>Phan Đức <span>Mạnh</span></h1>
            <div className={s.actions}>
              <a className={s.work} href="#du-an">{copy[language].viewWork}<Icon name="external" size={18}/></a>
              <a className={s.talk} href="#lien-he">{copy[language].contactNow}</a>
            </div>
          </div>
          <div className={s.base}>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={14}/></a>
            <a href={profile.facebook} target="_blank" rel="noreferrer">Facebook <Icon name="external" size={14}/></a>
            <a href="#gioi-thieu">{vi ? "Cuộn để khám phá" : "Scroll to explore"}<Icon name="down" size={16}/></a>
          </div>
        </section>

        <div className={s.stage} aria-hidden="true">
          <div className={s.stack}>
            <div className={s.closeup}><img src={profilePortrait} alt=""/></div>
            <div className={s.plate}><img src={profilePortrait} alt=""/></div>
            <div className={s.guides}><i/><b/></div>
            <Portrait secondary/>
            <Portrait/>
          </div>
        </div>

        <section className={s.about} inert={stage.pinned && stage.index === 0 ? "" : undefined}>
          <div>
            <div className="chapter">01 <span/>{copy[language].about}</div>
            <h2>{vi ? <>Mình là Mạnh.</> : <>I’m Mạnh.</>}</h2>
            <p>{vi ? "Có niềm đam mê phát triển phần mềm tại Đà Nẵng. Điều mình thích nhất khi phát triển phần mềm là biến một ý tưởng thành công cụ mà mọi người có thể dùng hằng ngày." :
              "I’m based in Da Nang and passionate about software development. What I love most is turning an idea into a tool people can use every day."}</p>
            <p>{vi ? "Với mình, mỗi dự án là một cơ hội để học hỏi, khám phá những lĩnh vực mới và từng bước hoàn thiện bản thân trong một thế giới công nghệ không ngừng thay đổi." :
              "To me, every project is a chance to learn, explore new fields and keep growing step by step in an ever-changing world of technology."}</p>
          </div>
          <div className={s.still} aria-hidden="true"><Portrait secondary/></div>
        </section>
      </div>
      <span id="gioi-thieu" className={s.destination} />
    </div>
  );
}
