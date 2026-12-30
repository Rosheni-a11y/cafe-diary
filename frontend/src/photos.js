// Finds the photos that exist when the site is built. A missing photo is fine:
// the polaroid then says "Photo coming soon".
const files = import.meta.glob("./photos/*.webp", {
  eager: true,
  import: "default",
});

// What each photo shows, for people who can't see it.
const DESCRIPTIONS = {
  "neko-and-kopi-1":
    "A covered patio with a chess table, a small pond and purple flowers",
  "peppermint-cafe-1":
    "The front of the cafe, with big plant pots and a balcony upstairs",
};

/** The main photo of a cafe, or null if there isn't one. */
export function findPhoto(slug) {
  const name = `${slug}-1`;
  const url = files[`./photos/${name}.webp`];
  return url ? { url, description: DESCRIPTIONS[name] ?? "" } : null;
}
