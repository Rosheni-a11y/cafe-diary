/** A paper cafe bill. Each line is a list item, and children go below them. */
export default function Bill({ title, lines, children }) {
  return (
    <div className="bill">
      <div className="bill-paper">
        <p id="bill-title">{title}</p>
        <ul aria-labelledby="bill-title">
          {lines.map(({ item, price }) => (
            <li key={item}>
              {item} {price && <span>{price}</span>}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}
