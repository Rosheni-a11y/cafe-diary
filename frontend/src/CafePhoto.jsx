import cupSeat from "./drawings/cup-seat.svg";

/** A cafe's photo, or my drawing when there is no photo yet. */
export default function CafePhoto({ photo }) {
  if (photo) {
    return (
      <img className="cafe-photo" src={photo.url} alt={photo.description} />
    );
  }
  return (
    <div className="cafe-photo no-photo">
      <img src={cupSeat} alt="" className="sticker" />
      <p>Photo coming soon</p>
    </div>
  );
}
