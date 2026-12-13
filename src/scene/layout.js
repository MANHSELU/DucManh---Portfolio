import { projects } from "../data/projects.js";

export const STAR_RADIUS = 0.85;

const SLOTS = 5;
const ORBIT_SPEED = 0.07;
const ORBIT_START = 0.6;
// Projects take these slots first, so they sit apart and close to the camera.
const ORDER = [1, 3, 0, 4, 2];
const ORBITS = [2.8, 3.9, 5.0, 6.2, 7.4];

// A new entry in data/projects.js fills the next empty planet.
export const PLANETS = Object.fromEntries(
  Array.from({ length: Math.max(SLOTS, projects.length) }, (_, i) => {
    const project = projects[i];
    const slot = i < SLOTS ? ORDER[i] : i;
    return [project?.id ?? "trong-" + (i + 1), {
      project: project ?? null,
      kind: project ? (i % 2 ? "moons" : "rings") : "grid",
      radius: project ? 0.6 : 0.36,
      orbit: ORBITS[slot] ?? 7.4 + (slot - 4) * 1.2,
      speed: ORBIT_SPEED,
      angle: ORBIT_START + (slot * 2 * Math.PI) / SLOTS,
      color: project ? "#8b8f94" : "#2c2e31",
    }];
  }),
);

export const SYSTEM_TILT = 0.1;

export function overviewView(aspect) {
  if (aspect < 1) {
    return {
      position: [0, 19, 25],
      target: [0, -1, 0],
      fov: Math.min(60, 34 / aspect),
    };
  }
  return { position: [2, 9, 16], target: [0, -0.6, 0], fov: 34 };
}

export const FOCUS_FOV = 34;
