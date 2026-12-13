import { lazy, Suspense, useEffect } from "react";
import Intro from "./components/Intro.jsx";
import Nav from "./components/Nav.jsx";
import Portfolio from "./components/Portfolio.jsx";
import { copy } from "./data/i18n.js";
import { useRoomStore } from "./store/useRoomStore.js";
import { useLanguageStore } from "./store/useLanguageStore.js";
import { useScrollLock } from "./hooks/useScrollLock.js";
import SceneBoundary from "./scene/SceneBoundary.jsx";
import styles from "./App.module.css";

const Experience = lazy(() => import("./scene/Experience.jsx"));
const PanelHost = lazy(() => import("./panels/PanelHost.jsx"));

export default function App() {
  const { focus, panel, exploring, setExploring } = useRoomStore();
  const language = useLanguageStore((state) => state.language);
  useScrollLock(exploring);

  useEffect(() => {
    // Section URLs are native anchors. Only the optional 3D view uses sheets.
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!exploring) return;
    const onKey = (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const room = useRoomStore.getState();
      if (room.focus) room.close();
      else room.setExploring(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exploring]);

  useEffect(() => {
    const text = copy[language];
    document.documentElement.lang = language;
    document.title = text.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", text.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", text.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", text.pageDescription);
  }, [language]);

  return (
    <>
      <Nav />
      <main id="top" inert={exploring ? "" : undefined}>
        <Intro />
        <Portfolio />
      </main>
      {exploring && (
        <div className={styles.room} data-scene="">
          <SceneBoundary onUnavailable={() => setExploring(false)}>
            <Suspense fallback={null}><Experience /></Suspense>
          </SceneBoundary>
          {!focus && <div className={styles.sceneFooter}>
            <button onClick={() => setExploring(false)}>← {language === "vi" ? "Quay lại" : "Back"}</button>
            <span>{copy[language].heroHint}</span>
          </div>}
        </div>
      )}
      {panel && <Suspense fallback={null}><PanelHost /></Suspense>}
    </>
  );
}
