import CafeNav from "./CafeNav.jsx";
import CafePhoto from "./CafePhoto.jsx";
import { findPhoto } from "./photos.js";
import PawPrints from "./PawPrints.jsx";
import Place from "./Place.jsx";
import { priceText } from "./priceText.js";

/** One page of a cafe. Without a part, it is the first page. */
export default function CafePage({ cafe, parts, part }) {
  return (
    <article className="cafe-page">
      <CafeNav cafe={cafe} parts={parts} currentSlug={part?.slug ?? null} />
      {part ? <CafePart cafe={cafe} part={part} /> : <AboutCafe cafe={cafe} />}
    </article>
  );
}

function CafePart({ cafe, part }) {
  return (
    <div className="cafe-part" data-part={part.slug}>
      <header>
        <h1>{part.title}</h1>
        <p>at {cafe.name}</p>
        <PawPrints slug={cafe.slug} />
      </header>
      {part.content}
    </div>
  );
}

function AboutCafe({ cafe }) {
  return (
    <div className="cafe-top">
      <CafePhoto photo={findPhoto(cafe.slug)} />
      <div className="cafe-sheet">
        <PawPrints slug={cafe.slug} />
        <h1>{cafe.name}</h1>
        <Place area={cafe.address ?? cafe.area} />
        <p className="price-line">
          {cafe.price_lkr === null
            ? "Price unknown"
            : `Around ${priceText(cafe.price_lkr)} per person`}
        </p>
        {cafe.moods.length > 0 && (
          <ul className="moods" aria-label="Good for">
            {cafe.moods.map((mood) => (
              <li key={mood}>{mood}</li>
            ))}
          </ul>
        )}
        {cafe.my_note && <p className="my-note">{cafe.my_note}</p>}
      </div>
    </div>
  );
}
