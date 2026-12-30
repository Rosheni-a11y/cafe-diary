import Bill from "./Bill.jsx";
import breakfast from "./cover/breakfast.webp";
import cornerTable from "./cover/corner-table.webp";
import latte from "./cover/latte.webp";
import rainyWindow from "./cover/rainy-window.webp";
import catSeat from "./drawings/cat-seat.svg";
import HandUnderline from "./HandUnderline.jsx";
import { Link } from "./router.jsx";

// Pictures I may not publish. Git ignores them, so only my laptop has them and
// the live site shows the drawings instead.
const laptopOnly = import.meta.glob("./cover/laptop-only/*.webp", {
  eager: true,
  import: "default",
});

function myPictureOr(drawing, name) {
  return laptopOnly[`./cover/laptop-only/${name}.webp`] ?? drawing;
}

const cassette = myPictureOr(null, "cassette");

// The place decides where a picture lies on the table (see styles.css).
const PICTURES = [
  {
    place: "window",
    url: cassette ?? rainyWindow,
    description: cassette
      ? "A clear cassette tape and earphones in warm sunlight"
      : "A coffee and a pile of books by a rainy window",
  },
  {
    place: "corner",
    url: myPictureOr(cornerTable, "corner-table"),
    description: "A small round table with a coffee, in a sunny corner",
  },
  {
    place: "breakfast",
    url: myPictureOr(breakfast, "breakfast"),
    description: "A coffee, a croissant and a pink rose on a wooden table",
  },
  {
    place: "latte",
    url: myPictureOr(latte, "latte"),
    description: "Milk being poured into a cup of coffee",
  },
];

const USUAL_ORDER = [
  { item: "1 corner seat" },
  { item: "1 strong coffee" },
  { item: "1 plug and wifi, please" },
  { item: "0 rush" },
];

export default function LandingPage({ cafes }) {
  return (
    <div className="landing">
      <div className="landing-title">
        <h1>
          The Corner <HandUnderline>Seat</HandUnderline>
        </h1>
        <p>My Sri Lanka cafe diary</p>
      </div>
      <div className="table">
        {PICTURES.map(({ place, url, description }) => (
          <div key={place} className={`picture ${place}`}>
            <img src={url} alt={description} />
          </div>
        ))}
        <Bill title="My usual order" lines={USUAL_ORDER}>
          {/* Left out while the cafes are loading or if they didn't load. */}
          {cafes.length > 0 && <p>Cafes so far: {cafes.length}</p>}
        </Bill>
        {/* Empty alt: the drawing is decoration, so screen readers skip it. */}
        <img
          src={catSeat}
          alt=""
          className="sticker"
          width="1050"
          height="1000"
        />
      </div>
      <Link to="/explore" className="button">
        Explore
      </Link>
    </div>
  );
}
