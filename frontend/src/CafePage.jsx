import Bill from "./Bill.jsx";
import CafePhoto from "./CafePhoto.jsx";
import { findPhoto } from "./photos.js";
import Place from "./Place.jsx";
import { rupees } from "./priceText.js";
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

function billLines(price) {
  if (price === null) return [{ item: "Price unknown" }];
  return [
    { item: "1 person", price: rupees(price) },
    { item: "2 people", price: rupees(price * 2) },
  ];
}

export default function CafePage({ cafe }) {
  return (
    <article className="cafe-page">
      <Link to={`/explore?cafe=${cafe.slug}`} className="button back">
        Back to the cafes
      </Link>
      <CafePhoto photo={findPhoto(cafe.slug)} />
      <div className="cafe-sheet">
        <h1>{cafe.name}</h1>
        <Place area={cafe.area} />
        {cafe.moods.length > 0 && (
          <ul className="moods" aria-label="Good for">
            {cafe.moods.map((mood) => (
              <li key={mood}>{mood}</li>
            ))}
          </ul>
        )}
        {cafe.my_note && <p className="my-note">{cafe.my_note}</p>}
        <h2 className="only-for-screen-readers">What’s there</h2>
        <dl className="facts">
          {FACTS.map(([field, label]) => (
            <div key={field}>
              <dt>{label}</dt>
              <dd>{yesNoText(cafe[field])}</dd>
            </div>
          ))}
        </dl>
        <Bill title="Around how much?" lines={billLines(cafe.price_lkr)} />
      </div>
    </article>
  );
}
