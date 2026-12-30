function toSlug(name) {
  return name
    .toLowerCase()
    .replaceAll("&", " and ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Gives every cafe a readable, unique name for its link. */
export function addSlugs(cafes) {
  const used = new Set();
  return cafes.map((cafe) => {
    let slug = toSlug(cafe.name) || `cafe-${cafe.id}`;
    if (used.has(slug)) slug = `${slug}-${cafe.id}`;
    used.add(slug);
    return { ...cafe, slug };
  });
}
