/**
 * A paper cafe bill. Each line is a list item with a price, or with a bar for
 * the share of people (a percentage). Children go below the lines.
 */
export default function Bill({ title, lines, children }) {
  return (
    <div className="bill">
      <div className="bill-paper">
        <p id="bill-title">{title}</p>
        <ul aria-labelledby="bill-title">
          {lines.map(({ item, price, share }) => (
            <li key={item}>
              {item} {price && <span>{price}</span>}
              {share !== undefined && <ShareBar share={share} />}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}

function ShareBar({ share }) {
  return (
    <div className="share-bar" style={{ "--share": `${share}%` }}>
      <span className="only-for-screen-readers">about {share}% of people</span>
    </div>
  );
}
