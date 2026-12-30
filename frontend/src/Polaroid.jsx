export default function Polaroid({ caption, children }) {
  return (
    <div className="polaroid">
      <div className="polaroid-photo">Photo coming soon</div>
      {caption && <p className="polaroid-caption">{caption}</p>}
      {children}
    </div>
  );
}
