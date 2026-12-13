import { useEffect, useRef, useState } from "react";
import { sections } from "../data/sections.js";
import { copy, localized } from "../data/i18n.js";
import { useLanguageStore } from "../store/useLanguageStore.js";
import { useRoomStore } from "../store/useRoomStore.js";
import { useScrollLock } from "../hooks/useScrollLock.js";
import Icon from "./Icon.jsx";
import styles from "./Nav.module.css";

export default function Nav() {
  const { exploring, setExploring, panel } = useRoomStore();
  const { language, setLanguage } = useLanguageStore();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef(null);
  const text = copy[language];
  useScrollLock(menu);

  useEffect(() => {
    const header = toggle.current.closest("header");
    const targets = sections.map(({ id }) => document.getElementById(id));
    function track() {
      const current = targets.filter(el => el.getBoundingClientRect().top < innerHeight * .38);
      const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      header.style.setProperty("--read", Math.min(100, (100 * scrollY) / distance) + "%");
      setActive(atEnd ? "lien-he" : current.at(-1)?.id || "");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const body = document.getElementById('top');
    body.inert = true;
    document.querySelector('#sections a')?.focus();
    const dismiss = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenu(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", dismiss, true);
    return () => {
      if (!exploring) body.inert = false;
      window.removeEventListener("keydown", dismiss, true);
    };
  }, [menu, exploring]);

  useEffect(() => {
    const wideScreen = matchMedia("(min-width: 961px)");
    const reset = () => setMenu(false);
    wideScreen.addEventListener("change", reset);
    return () => wideScreen.removeEventListener("change", reset);
  }, []);

  function link(section) {
    const { id, nav } = section;
    return <a key={id} href={"#" + id}
      aria-current={!exploring && active === id ? "location" : undefined}
      onClick={event => {
        setMenu(false);
        if (exploring) {
          // The page is locked behind the 3D view, so leave it before scrolling.
          event.preventDefault();
          setExploring(false);
          requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView();
            history.replaceState(null, "", "#" + id);
          });
        }
      }}>
      <small aria-hidden="true">0{sections.indexOf(section) + 1}</small>
      {localized(nav, language)}{id === "lien-he" && <Icon name="external" size={16} />}
    </a>;
  }

  return (
    <header className={styles.nav} data-menu-open={menu || undefined} inert={panel ? "" : undefined}>
      <a href="#top" className={styles.brand} aria-label={text.home}
        onClick={() => { setMenu(false); setExploring(false); }}>
        <span>Phan Đức Mạnh</span>
      </a>
      <nav id="sections" className={styles.links} aria-label={text.navLabel}>
        {sections.map(link)}
      </nav>
      <div className={styles.controls}>
        <div className={styles.language} role="group" aria-label={text.languageLabel}>
          {["vi", "en"].map((option) => (
            <button type="button" key={option} aria-pressed={language === option}
              aria-label={option === "vi" ? "Tiếng Việt" : "English"}
              onClick={() => setLanguage(option)}>{option.toUpperCase()}</button>
          ))}
        </div>
        {link(sections.at(-1))}
        <button ref={toggle} type="button" className={styles.menu} aria-controls="sections" aria-expanded={menu}
          aria-label={menu ? text.close : text.navLabel} onClick={() => setMenu(!menu)}>
          <Icon name={menu ? "close" : "menu"} size={26} />
        </button>
      </div>
    </header>
  );
}
