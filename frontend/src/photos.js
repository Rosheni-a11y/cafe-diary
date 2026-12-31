// Finds the photos that exist when the site is built. A missing photo is fine:
// the page then says "Photo coming soon".
const files = import.meta.glob("./photos/*.webp", {
  eager: true,
  import: "default",
});

// What each photo shows, for people who can't see it.
const DESCRIPTIONS = {
  "neko-and-kopi-1":
    "A covered patio with a chess table, a small pond and purple flowers",
  "neko-and-kopi-2":
    "A striped cat lying on a garden table, and a white cat on a blue chair",
  "neko-and-kopi-3":
    "A sleepy calico cat on a wooden table, in front of painted windows",
  "neko-and-kopi-4":
    "Two cats resting next to a chess board, with a hammock behind them",
  "neko-and-kopi-5":
    "A living room with cane chairs, soft toys and paintings on a blue wall",
  "neko-and-kopi-6": "An indoor garden with ferns, a small pond and a clock",
  "peppermint-cafe-1":
    "The front of the cafe, with big plant pots and a balcony upstairs",
};

function findNumbered(slug, number) {
  const name = `${slug}-${number}`;
  const url = files[`./photos/${name}.webp`];
  return url ? { url, description: DESCRIPTIONS[name] ?? "" } : null;
}

/** The main photo of a cafe, or null if there isn't one. */
export function findPhoto(slug) {
  return findNumbered(slug, 1);
}

/** Photo number 1, 2, 3 and so on, without gaps. */
export function findAllPhotos(slug) {
  const photos = [];
  let photo = findPhoto(slug);
  while (photo) {
    photos.push(photo);
    photo = findNumbered(slug, photos.length + 1);
  }
  return photos;
}
