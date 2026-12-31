import icedCoffee from "./drawings/iced-coffee.svg";
import { findMap } from "./maps.js";
import OutsideLink from "./OutsideLink.jsx";
import PawPrints from "./PawPrints.jsx";
import Pin from "./Pin.jsx";

function googleMapsUrl({ map_url, lat, lng }) {
  return (
    map_url ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
  );
}

/** The real streets around the cafe. The whole map opens Google Maps. */
export default function CafeMap({ cafe }) {
  const map = findMap(cafe.slug);
  if (!map) return null;
  return (
    <>
      <OutsideLink href={googleMapsUrl(cafe)} className="cafe-map">
        <span className="map-board">
          <img src={map} alt={`Street map around ${cafe.name}`} />
          <PawPrints slug={cafe.slug} />
          <span className="map-pin" aria-hidden="true">
            <Pin width={30} />
            <span>{cafe.name}</span>
          </span>
        </span>
        <img src={icedCoffee} alt="" className="sticker map-coffee" />
        <span className="map-hint">Tap to open Google Maps</span>
      </OutsideLink>
      {/* OpenStreetMap asks for this credit wherever its data is shown. */}
      <p className="map-credit">
        ©{" "}
        <OutsideLink href="https://www.openstreetmap.org/copyright">
          OpenStreetMap contributors
        </OutsideLink>
      </p>
    </>
  );
}
