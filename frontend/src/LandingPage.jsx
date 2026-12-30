import Bill from "./Bill.jsx";
import breakfast from "./cover/breakfast.webp";
import coffeeBar from "./cover/coffee-bar.webp";
import latte from "./cover/latte.webp";
import recordPlayer from "./cover/record-player.webp";
import catCup from "./drawings/cat-cup.svg";
import HandUnderline from "./HandUnderline.jsx";
import { Link } from "./router.jsx";

// The place decides where a picture lies on the table (see styles.css).
const PICTURES = [
  {
    place: "music",
    url: recordPlayer,
    description: "A record playing next to a warm lamp",
  },
  {
    place: "corner",
    url: coffeeBar,
    description: "A barista making coffee under two menu boards",
  },
  {
    place: "breakfast",
    url: breakfast,
    description: "A latte, cheesecake and a croissant on a round table",
  },
  {
    place: "latte",
    url: latte,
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
      <Link to="/explore" className="button">
        Explore
      </Link>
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
          src={catCup}
          alt=""
          className="sticker"
          width="1050"
          height="1000"
        />
      </div>
    </div>
  );
}
