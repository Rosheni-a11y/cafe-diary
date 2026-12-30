import { findPhoto } from "./photos.js";
import Polaroid from "./Polaroid.jsx";
import { priceText } from "./priceText.js";
import { Link } from "./router.jsx";

const FACTS = [
  ["wifi", "WiFi"],
  ["plugs", "Plugs"],
  ["quiet", "Quiet"],
  ["ac", "AC"],
  ["indoor", "Indoor seats"],
];

function yesNoText(value) {
  if (value === null) return "Unknown";
  return value ? "Yes" : "No";
}

export default function CafePage({ cafe }) {
  return (
    <article>
      <div className="cafe-top">
        <div className="cafe-top-inside">
          <Link to={`/explore?cafe=${cafe.slug}`} className="back">
            Back to the cafes
          </Link>
          <Polaroid photo={findPhoto(cafe.slug)} caption={cafe.area} />
          <div>
            <h1>{cafe.name}</h1>
            {cafe.my_note && <p>{cafe.my_note}</p>}
          </div>
        </div>
      </div>
      <div className="cafe-details">
        <p className="sticky-note">{priceText(cafe.price_lkr)}</p>
        <div>
          {cafe.moods.length > 0 && (
            <>
              <h2>Good for</h2>
              <ul className="moods">
                {cafe.moods.map((mood) => (
                  <li key={mood}>{mood}</li>
                ))}
              </ul>
            </>
          )}
          <h2>What’s there</h2>
          <dl className="facts">
            {FACTS.map(([field, label]) => (
              <div key={field}>
                <dt>{label}</dt>
                <dd>{yesNoText(cafe[field])}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
