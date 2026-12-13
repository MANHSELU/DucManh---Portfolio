import { Html } from "@react-three/drei";
import { localized } from "../../data/i18n.js";
import { useLanguageStore } from "../../store/useLanguageStore.js";
import { useRoomStore } from "../../store/useRoomStore.js";
import { PLANETS } from "../layout.js";
import styles from "./BodyLabel.module.css";

export default function BodyLabel({ id, offset }) {
  const visible = useRoomStore((state) => state.focus === null);
  const lit = useRoomStore((state) => state.hovered === id);
  const open = useRoomStore((state) => state.open);
  const language = useLanguageStore((state) => state.language);
  const { project } = PLANETS[id];
  const vi = language === "vi";
  if (!visible) return null;

  return (
    <Html position={offset} zIndexRange={[6, 0]}>
      {project ? (
        <button type="button" className={styles.label} data-lit={lit || undefined} onClick={() => open(id)}>
          <span className={styles.name}>{localized(project.name, language).split(" · ")[0]}</span>
          <span className={styles.action}>{vi ? "Bấm để xem" : "Click to view"}</span>
        </button>
      ) : (
        <span className={styles.label + " " + styles.empty}>{vi ? "Đang trống" : "Empty"}</span>
      )}
    </Html>
  );
}
