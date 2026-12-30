function priceText(price) {
  if (price === null) return "Price unknown";
  return `Around LKR ${price.toLocaleString("en-US")} per person`;
}

export default function CafeCard({ cafe }) {
  return (
    <li className="page">
      <article className="cafe">
        <div className="polaroid">
          <div className="polaroid-photo">Photo coming soon</div>
          {cafe.area && <p className="polaroid-caption">{cafe.area}</p>}
        </div>
        <div className="cafe-words">
          <h2>{cafe.name}</h2>
          <p className="price">{priceText(cafe.price_lkr)}</p>
          {cafe.my_note && <p>{cafe.my_note}</p>}
        </div>
      </article>
    </li>
  );
}
