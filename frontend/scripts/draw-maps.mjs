// Draws a small street map around every cafe, from OpenStreetMap data.
// Run it by hand after adding a cafe: node scripts/draw-maps.mjs
// The map data needs the credit shown in src/CafeMap.jsx.
import { readFile, writeFile } from "node:fs/promises";

import { addSlugs } from "../src/slugs.js";

const WIDTH = 400;
const HEIGHT = 440;
const PIXELS_PER_METRE = 1.25;
const RADIUS_METRES = 240;

// The widest roads are drawn last, on top of the small ones.
const ROAD_WIDTHS = [
  [/footway|path|steps/, 3],
  [/service|living_street/, 9],
  [/residential|unclassified|tertiary/, 15],
  [/trunk|primary|secondary/, 24],
];

function roadWidth(way) {
  return ROAD_WIDTHS.find(([kind]) => kind.test(way.tags.highway))?.[1] ?? 0;
}

async function loadWays({ lat, lng }) {
  const near = `(around:${RADIUS_METRES},${lat},${lng})`;
  const query = `[out:json][timeout:25];(way[highway]${near};way[building]${near};);out geom;`;
  const response = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "User-Agent": "cafe-map-script" },
    body: new URLSearchParams({ data: query }),
  });
  if (!response.ok) throw new Error(`OpenStreetMap said ${response.status}`);
  return (await response.json()).elements;
}

/** Turns places on Earth into places on the drawing, with the cafe centred. */
function toPoints(way, cafe) {
  const metresPerDegree = 111_320;
  const shrink = Math.cos((cafe.lat * Math.PI) / 180);
  return way.geometry.map(({ lat, lon }) => [
    WIDTH / 2 + (lon - cafe.lng) * metresPerDegree * shrink * PIXELS_PER_METRE,
    HEIGHT / 2 - (lat - cafe.lat) * metresPerDegree * PIXELS_PER_METRE,
  ]);
}

function toPath(points) {
  return `M${points.map((point) => point.map((n) => n.toFixed(1)).join(" ")).join("L")}`;
}

function lengthOf(points) {
  return points
    .slice(1)
    .reduce(
      (sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]),
      0,
    );
}

const isInside = ([x, y]) =>
  x > 15 && x < WIDTH - 15 && y > 15 && y < HEIGHT - 15;

/** One label per road name, on its longest visible piece. */
function drawLabels(roads) {
  const longest = new Map();
  for (const { way, points } of roads) {
    // "Wijerama Mawatha (McCarthy Road)" is too long for a small map.
    const name = way.tags.name?.replace(/ \(.*/, "");
    const visible = points.filter(isInside);
    if (!name || visible.length < 2) continue;
    const length = lengthOf(visible);
    if (length < name.length * 7 + 10) continue;
    if (length > (longest.get(name)?.length ?? 0)) {
      longest.set(name, { length, visible });
    }
  }
  return [...longest].map(([name, { visible }], i) => {
    const runsLeft = visible[0][0] > visible.at(-1)[0];
    const line = toPath(runsLeft ? visible.toReversed() : visible);
    return `<path id="road-${i}" d="${line}"/><text dy="4"><textPath href="#road-${i}" startOffset="50%">${escapeXml(name)}</textPath></text>`;
  });
}

function escapeXml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
}

function drawMap(ways, cafe) {
  const withPoints = ways.map((way) => ({ way, points: toPoints(way, cafe) }));
  const buildings = withPoints.filter(({ way }) => way.tags.building);
  const roads = withPoints
    .filter(({ way }) => way.tags.highway && roadWidth(way))
    .sort((a, b) => roadWidth(a.way) - roadWidth(b.way));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Map data: OpenStreetMap contributors, openstreetmap.org/copyright -->
<rect width="${WIDTH}" height="${HEIGHT}" fill="#F6F3EE"/>
<path fill="#EADDC0" stroke="#D3C3A2" d="${buildings.map(({ points }) => `${toPath(points)}Z`).join("")}"/>
<g fill="none" stroke="#A39685" stroke-linecap="round" stroke-linejoin="round">
${roads.map(({ way, points }) => `<path stroke-width="${roadWidth(way)}" d="${toPath(points)}"/>`).join("\n")}
</g>
<g fill="none" font-family="Trebuchet MS, sans-serif" font-size="12" font-weight="700" text-anchor="middle">
<style>text{fill:#2E231B;stroke:#F6F3EE;stroke-width:3;paint-order:stroke}</style>
${drawLabels(roads).join("\n")}
</g>
</svg>
`;
}

const cafesFile = new URL("../../data/cafes.json", import.meta.url);
const cafes = addSlugs(JSON.parse(await readFile(cafesFile, "utf8")));
for (const cafe of cafes) {
  if (cafe.lat === null || cafe.lng === null) continue;
  const drawing = drawMap(await loadWays(cafe), cafe);
  await writeFile(
    new URL(`../src/maps/${cafe.slug}.svg`, import.meta.url),
    drawing,
  );
  console.log(`Drew ${cafe.slug} (${drawing.length} characters)`);
}
