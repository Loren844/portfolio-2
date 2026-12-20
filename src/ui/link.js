// La liaison : une piste dessinée par-dessus la page, qui relie le panneau de la section lue
// à son composant sur la carte. Elle est routée comme sur un circuit, en segments droits et à 45°.
import { DESIGNATORS, SECTION_IDS } from "../content/index.js";

const NS = "http://www.w3.org/2000/svg";
const LEAD = 26; // longueur du premier segment, à la sortie du panneau

const svg = document.getElementById("link");
const make = (tag, attrs) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  svg.appendChild(el);
  return el;
};
const path = make("path", { class: "link-trace" });
const start = make("rect", { class: "link-start", width: 7, height: 7 });
const ring = make("circle", { class: "link-pad", r: 7 });
const dot = make("circle", { class: "link-dot", r: 2.6 });
const tag = make("text", { class: "link-tag" });

const panels = SECTION_IDS.map((id) => document.getElementById(`s-${id}`));

/** Repère sérigraphié de la clé survolée (`led2` -> D3), sinon celui de la section. */
function designator(stop, key) {
  const match = key?.match(/^(chip|led|cap)(\d+)$/);
  if (!match) return DESIGNATORS[stop];
  const n = Number(match[2]);
  return { chip: `U${n + 2}`, led: `D${n + 1}`, cap: `C${n + 1}` }[match[1]];
}

/**
 * Tracé de `s` vers `e` : on sort du panneau selon l'axe principal, on rattrape l'écart
 * par un segment à 45° (ou à angle droit s'il n'y a pas la place), puis on rejoint le composant.
 */
function route(s, e, axis) {
  const [a, b] = axis === "x" ? ["x", "y"] : ["y", "x"];
  const dir = Math.sign(e[a] - s[a]);
  const along = Math.abs(e[a] - s[a]);
  const across = e[b] - s[b];
  if (along < LEAD + 8) return null;
  const p = (u, v) => (axis === "x" ? [u, v] : [v, u]);
  const bend = s[a] + dir * LEAD;
  const diagonal = along - LEAD >= Math.abs(across);
  const points = [
    p(s[a], s[b]),
    p(bend, s[b]),
    diagonal ? p(bend + dir * Math.abs(across), e[b]) : p(bend, e[b]),
    p(e[a], e[b]),
  ];
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
}

let shown = 0;

/** Appelée à chaque image par la scène. */
export function drawLink({ x, y, stop, key, weight }) {
  const panel = panels[stop];
  const box = panel?.getBoundingClientRect();
  const vh = innerHeight;
  let d = null;
  let s = null;
  // Pas de liaison sur l'accueil : la fiche se suffit, et J1 est trop près du bord.
  if (stop > 0 && box && weight > 0 && box.bottom > 80 && box.top < vh - 40) {
    if (innerWidth > 820) {
      s = { x: box.right, y: Math.min(Math.max(box.top + 60, 96), box.bottom - 24, vh - 60) };
      d = route(s, { x, y }, "x");
    } else {
      s = { x: box.left + 44, y: box.top };
      d = route(s, { x, y }, "y");
    }
  }
  const goal = d ? weight : 0;
  shown += (goal - shown) * 0.25;
  svg.style.opacity = shown.toFixed(3);
  if (!d) return;

  path.setAttribute("d", `M${d}`);
  start.setAttribute("x", (s.x - 3.5).toFixed(1));
  start.setAttribute("y", (s.y - 3.5).toFixed(1));
  for (const c of [ring, dot]) {
    c.setAttribute("cx", x.toFixed(1));
    c.setAttribute("cy", y.toFixed(1));
  }
  tag.textContent = designator(stop, key);
  tag.setAttribute("x", (x + 12).toFixed(1));
  tag.setAttribute("y", (y - 12).toFixed(1));
}
