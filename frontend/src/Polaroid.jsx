export default function Polaroid({ photo, caption, children }) {
  return (
    <div className="polaroid">
      {photo ? (
        <img
          className="polaroid-photo"
          src={photo.url}
          alt={photo.description}
        />
      ) : (
        <div className="polaroid-photo">Photo coming soon</div>
      )}
      {caption && <p className="polaroid-caption">{caption}</p>}
      {children}
    </div>
  );
}
