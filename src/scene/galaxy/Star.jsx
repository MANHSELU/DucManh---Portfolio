import Human from "../human/Human.jsx";

const FIGURE_HEIGHT = 1.7;
const FIGURE_BASE = -0.95;

export default function Star() {
  return <Human height={FIGURE_HEIGHT} position={[0, FIGURE_BASE, 0]} follow />;
}
