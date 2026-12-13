import CopyButton from "../components/CopyButton.jsx";
import Sheet from "../components/Sheet.jsx";
import { copy } from "../data/i18n.js";
import { profile } from "../data/profile.js";
import { lazy, Suspense } from "react";
import SceneBoundary from "../scene/SceneBoundary.jsx";
import { useLanguageStore } from "../store/useLanguageStore.js";
import styles from "./ContactPanel.module.css";

const ContactScene = lazy(() => import("../scene/ContactScene.jsx"));

export default function ContactPanel() {
  const language = useLanguageStore((state) => state.language);
  const text = copy[language];

  return (
    <Sheet label={text.contact} flush>
      <div className={styles.contact}>
        <div className={styles.text}>
          <span className="mono" style={{ color: "var(--teal)" }}>
            {text.startProject.toUpperCase()}
          </span>
          <h2>
            {text.letsWork[0]}
            <br />
            {text.letsWork[1]}
          </h2>
          <p>{text.contactDescription}</p>
          <div className={styles.mailRow}>
            <a className={styles.mail} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyButton text={profile.email} className={styles.copy} />
          </div>
          <div className={styles.socials}>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <span aria-hidden="true">@</span>
              Email
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <span aria-hidden="true">GH</span>
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <span aria-hidden="true">in</span>
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <a href={profile.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <span aria-hidden="true">f</span>
              Facebook
              <span aria-hidden="true">↗</span>
            </a>
            {profile.cv && (
              <a href={profile.cv} download aria-label={text.downloadCv}>
                <span aria-hidden="true">CV</span>
                {text.downloadCv}
                <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>
        <div className={styles.scene}>
          <SceneBoundary><Suspense fallback={null}><ContactScene /></Suspense></SceneBoundary>
          <span className={`${styles.bubble} mono`}>{text.waitingForMail}</span>
        </div>
      </div>
    </Sheet>
  );
}
