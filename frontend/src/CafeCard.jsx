import CafePhoto from "./CafePhoto.jsx";
import { findPhoto } from "./photos.js";
import PawPrints from "./PawPrints.jsx";
import Place from "./Place.jsx";
import { priceText } from "./priceText.js";
import { Link } from "./router.jsx";

/** A polaroid that opens the cafe's own page. */
export default function CafeCard({ cafe }) {
  return (
    <Link to={`/cafes/${cafe.slug}`} className="cafe-card">
      <CafePhoto photo={findPhoto(cafe.slug)} />
      <p className="cafe-name">{cafe.name}</p>
      <Place area={cafe.area} />
      <PawPrints slug={cafe.slug} />
      <p className="price-tag">
        {priceText(cafe.price_lkr)}
        {cafe.price_lkr !== null && (
          <span className="only-for-screen-readers"> per person</span>
        )}
      </p>
    </Link>
  );
}
