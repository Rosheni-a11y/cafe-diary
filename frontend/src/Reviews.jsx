import { useEffect, useState } from "react";

import { fetchReviews } from "./api.js";
import OutsideLink from "./OutsideLink.jsx";
import ReviewForm from "./ReviewForm.jsx";
import { StarRating } from "./Stars.jsx";

/** Approved reviews, a form for a new one, and a link to Google's reviews. */
export default function Reviews({ cafe }) {
  const googleUrl = cafe.google_reviews_url ?? cafe.map_url;
  // Without this public key there is no bot check, so there is no form.
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  return (
    <>
      <ReviewList cafe={cafe} />
      {siteKey && <ReviewForm cafe={cafe} siteKey={siteKey} />}
      {googleUrl && (
        <OutsideLink href={googleUrl} className="button">
          Read reviews on Google
        </OutsideLink>
      )}
    </>
  );
}

function ReviewList({ cafe }) {
  const [status, setStatus] = useState("loading");
  const [reviews, setReviews] = useState([]);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    // If the page closes or tries again, ignore the old answer.
    let ignore = false;
    fetchReviews(cafe.id)
      .then((loaded) => {
        if (ignore) return;
        setReviews(loaded);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [cafe.id, attempt]);

  function tryAgain() {
    setStatus("loading");
    setAttempt(attempt + 1);
  }

  if (status === "loading") return <p role="status">Loading the reviews...</p>;
  if (status === "error") {
    return (
      <div role="alert" className="reviews-error">
        <p>The reviews didn’t load.</p>
        <button type="button" className="quiet-button" onClick={tryAgain}>
          Try again
        </button>
      </div>
    );
  }
  if (reviews.length === 0) return <p>No reviews here yet.</p>;
  return (
    <ul className="reviews">
      {reviews.map(({ id, nickname, stars, comment, written_on }) => (
        <li key={id}>
          <StarRating stars={stars} />
          {/* React shows this as plain text, never as HTML. */}
          <p className="review-comment">{comment}</p>
          <p className="review-writer">
            {nickname},{" "}
            <time dateTime={written_on}>{dateText(written_on)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}

function dateText(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
