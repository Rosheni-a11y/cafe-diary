import CafeDeck from "./CafeDeck.jsx";
import CafePath from "./CafePath.jsx";
import cupSeat from "./drawings/cup-seat.svg";
import { useIsPhone } from "./useIsPhone.js";

/** The address remembers which cafe we looked at last. */
export default function ExplorePage({ cafes, topSlug }) {
  const Cafes = useIsPhone() ? CafePath : CafeDeck;

  return (
    <div className="explore">
      {/* The cards say enough. Screen readers still get the title. */}
      <h1 className="only-for-screen-readers">Explore</h1>
      <div className="explore-doodle">
        <p>Where shall we sit today?</p>
        <img src={cupSeat} alt="" className="sticker" />
      </div>
      <Cafes cafes={cafes} topSlug={topSlug} />
    </div>
  );
}
