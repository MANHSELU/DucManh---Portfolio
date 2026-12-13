import ProjectDetails from "../components/ProjectDetails.jsx";
import { projects } from "../data/projects.js";
import { useLanguageStore } from "../store/useLanguageStore.js";
import { useRoomStore } from "../store/useRoomStore.js";

export default function PanelHost() {
  const panel = useRoomStore((state) => state.panel);
  const close = useRoomStore((state) => state.close);
  const language = useLanguageStore((state) => state.language);
  const project = projects.find((item) => item.id === panel);
  return project ? <ProjectDetails key={project.id} project={project} language={language} close={close} /> : null;
}
