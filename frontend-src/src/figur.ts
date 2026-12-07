/** Profilbild statt Punkt: rundes Bild mit farbigem Ring. */
import { svg } from "lit";
import type { LiveFigur } from "./types";

/** Tier laut Zuordnung, sonst laut Sensor. */
export const istTier = (f: LiveFigur): boolean =>
  f.bewohner ? f.bewohner.tier : f.markierung === "hund" || f.tags.includes("hund") || f.art === "pet";

/** Bild für eine Figur oder `null`, wenn ein Punkt gezeichnet werden soll. */
export function profilbild(f: LiveFigur, x: number, y: number, r: number, farbe: string) {
  const bild = f.bewohner?.bild;
  if (!bild) return null;
  const g = r * 1.4;
  return svg`<g class="profilbild" style=${f.gehalten ? "opacity:0.55" : ""}>
    <image href=${bild} x=${x - g} y=${y - g} width=${2 * g} height=${2 * g} preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"><title>${f.bewohner?.name}</title></image>
    <circle cx=${x} cy=${y} r=${g} style=${`fill:none;stroke:${farbe};stroke-width:${r * 0.25}`} />
  </g>`;
}
