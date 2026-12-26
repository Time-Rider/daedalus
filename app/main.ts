import { generateMap, mapToSvg } from "../src/index.js";
import "./style.css";

function element<T extends HTMLElement>(id: string): T {
  const result = document.getElementById(id);
  if (!result) throw new Error(`Missing element: ${id}`);
  return result as T;
}

const controls = element<HTMLFormElement>("controls");
const coverage = element<HTMLInputElement>("coverage");
const width = element<HTMLInputElement>("width");
const height = element<HTMLInputElement>("height");
const minCount = element<HTMLInputElement>("min-count");
const maxCount = element<HTMLInputElement>("max-count");
const minRadius = element<HTMLInputElement>("min-radius");
const maxRadius = element<HTMLInputElement>("max-radius");
const minVertices = element<HTMLInputElement>("min-vertices");
const maxVertices = element<HTMLInputElement>("max-vertices");
const attempts = element<HTMLInputElement>("attempts");
const clearance = element<HTMLInputElement>("clearance");
const generate = element<HTMLButtonElement>("generate");
const save = element<HTMLButtonElement>("save");
const preview = element<HTMLDivElement>("preview");
const status = element<HTMLDivElement>("status");
let svg: string | null = null;

controls.addEventListener("submit", (event) => {
  event.preventDefault();
  const options = {
    coverage: coverage.valueAsNumber / 100,
    width: width.valueAsNumber,
    height: height.valueAsNumber,
    obstacleMinCount: minCount.valueAsNumber,
    obstacleMaxCount: maxCount.valueAsNumber,
    obstacleMinRadius: minRadius.valueAsNumber,
    obstacleMaxRadius: maxRadius.valueAsNumber,
    obstacleMinVertices: minVertices.valueAsNumber,
    obstacleMaxVertices: maxVertices.valueAsNumber,
    placementAttempts: attempts.valueAsNumber,
    clearance: clearance.valueAsNumber
  };
  generate.disabled = true;
  status.textContent = "Generating…";
  window.setTimeout(() => {
    try {
      const map = generateMap(options);
      svg = mapToSvg(map);
      preview.innerHTML = svg;
      status.textContent = "";
      save.disabled = false;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      status.textContent = svg === null ? message : `${message} Previous map retained.`;
    } finally {
      generate.disabled = false;
    }
  }, 0);
});

save.addEventListener("click", () => {
  if (svg === null) return;
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "daedalus-map.svg";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});
