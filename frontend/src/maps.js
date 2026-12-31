// Drawn by scripts/draw-maps.mjs. A cafe without a map is fine.
const files = import.meta.glob("./maps/*.svg", {
  eager: true,
  import: "default",
  // Always a separate file, so the maps don't make the page's code bigger.
  query: "?no-inline",
});

export function findMap(slug) {
  return files[`./maps/${slug}.svg`] ?? null;
}
