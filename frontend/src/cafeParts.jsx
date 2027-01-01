import CafeMap from "./CafeMap.jsx";
import Gallery from "./Gallery.jsx";
import { findMap } from "./maps.js";
import OutsideLink from "./OutsideLink.jsx";
import { findAllPhotos } from "./photos.js";
import PrintedReceipt from "./PrintedReceipt.jsx";
import Reviews from "./Reviews.jsx";

const FACTS = [
  ["wifi", "WiFi"],
  ["plugs", "Plugs"],
  ["quiet", "Quiet"],
  ["ac", "AC"],
  ["indoor", "Indoor seats"],
];

function yesNoText(value) {
  if (value === null) return "Unknown";
  return value ? "Yes" : "No";
}

/**
 * The pages of one cafe, after its first page. Each has a slug for its link.
 * A page without any details is left out, so no link leads to an empty page.
 */
export function getCafeParts(cafe) {
  const hasPrice = cafe.price_lkr !== null || cafe.price_reports;
  const map = findMap(cafe.slug);
  const hasContact = cafe.phone || cafe.instagram_url || cafe.tiktok_url;
  const photos = findAllPhotos(cafe.slug);

  const parts = [
    // One photo is already on the first page.
    photos.length > 1 && {
      slug: "photos",
      title: "Photos",
      content: <Gallery photos={photos} />,
    },
    (hasPrice || cafe.menu_url) && {
      slug: "prices",
      title: cafe.menu_url ? "Menu & prices" : "Prices",
      content: (
        <>
          {hasPrice && <PrintedReceipt cafe={cafe} />}
          {cafe.menu_url && (
            <OutsideLink href={cafe.menu_url} className="button">
              See the full menu
            </OutsideLink>
          )}
        </>
      ),
    },
    (map || cafe.address || cafe.map_url) && {
      slug: "map",
      title: "Map",
      content: (
        <>
          {cafe.address && (
            <address>
              <span>You’ll find it at</span>
              <strong>{cafe.address}</strong>
            </address>
          )}
          <CafeMap cafe={cafe} />
          {!map && cafe.map_url && (
            <OutsideLink href={cafe.map_url} className="button">
              Open in Google Maps
            </OutsideLink>
          )}
        </>
      ),
    },
    {
      slug: "whats-there",
      title: "What’s there",
      content: (
        <LineList
          lines={FACTS.map(([field, label]) => [label, yesNoText(cafe[field])])}
        />
      ),
    },
    cafe.opening_hours && {
      slug: "hours",
      title: "Opening hours",
      content: <LineList lines={Object.entries(cafe.opening_hours)} />,
    },
    hasContact && {
      slug: "contact",
      title: "Contact",
      content: <Contact cafe={cafe} />,
    },
    { slug: "reviews", title: "Reviews", content: <Reviews cafe={cafe} /> },
  ];
  return parts.filter(Boolean);
}

function LineList({ lines }) {
  return (
    <dl className="line-list">
      {lines.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Contact({ cafe }) {
  return (
    <div className="contact-links">
      {cafe.phone && (
        <a href={`tel:${cafe.phone.replaceAll(" ", "")}`} className="button">
          Call {cafe.phone}
        </a>
      )}
      {cafe.instagram_url && (
        <OutsideLink href={cafe.instagram_url} className="button">
          Instagram
        </OutsideLink>
      )}
      {cafe.tiktok_url && (
        <OutsideLink href={cafe.tiktok_url} className="button">
          TikTok
        </OutsideLink>
      )}
    </div>
  );
}
