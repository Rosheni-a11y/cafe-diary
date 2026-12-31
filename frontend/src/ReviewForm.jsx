import { useCallback, useState } from "react";

import { sendReview } from "./api.js";
import BotCheck from "./BotCheck.jsx";
import { StarInput } from "./Stars.jsx";

// The backend checks the same limits again.
const MAX_NICKNAME = 30;
const MAX_COMMENT = 500;

const CHECK_FAILED =
  "The check for robots didn’t work. Reload the page, then try again.";

function errorText(status) {
  if (status === 403) return CHECK_FAILED;
  if (status === 422) return "Please add a name, stars and a short comment.";
  return "Your review wasn’t sent. Please try again in a moment.";
}

export default function ReviewForm({ cafe, siteKey }) {
  const [status, setStatus] = useState("writing");
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);
  const [comment, setComment] = useState("");
  // A code works once. A new key makes a new bot check, with a new code.
  const [attempt, setAttempt] = useState(1);
  const showCheckError = useCallback(() => setError(CHECK_FAILED), []);

  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStatus("sending");
    setError(null);
    try {
      await sendReview(cafe.id, {
        nickname: fields.get("nickname"),
        stars: Number(fields.get("stars")),
        comment,
        bot_check_token: token,
      });
      setStatus("sent");
    } catch (problem) {
      setError(errorText(problem.status));
      setStatus("writing");
      setToken(null);
      setAttempt(attempt + 1);
    }
  }

  if (status === "sent") {
    return (
      <p className="review-sent" role="status">
        Thank you! I read every review first. After that, yours shows here.
      </p>
    );
  }

  return (
    <form className="review-form" onSubmit={submit}>
      <h2>Have you been there?</h2>
      <label>
        Your nickname
        <input
          name="nickname"
          required
          maxLength={MAX_NICKNAME}
          autoComplete="nickname"
        />
      </label>
      <StarInput />
      <label>
        Your review
        <textarea
          rows={4}
          required
          maxLength={MAX_COMMENT}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          aria-describedby="comment-help"
        />
      </label>
      <p id="comment-help" className="form-help">
        {comment.length} of {MAX_COMMENT} letters. Everybody can read this, so
        please leave out phone numbers and emails.
      </p>
      <BotCheck
        key={attempt}
        siteKey={siteKey}
        onToken={setToken}
        onError={showCheckError}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={!token || status === "sending"}>
        {status === "sending" ? "Sending..." : "Send my review"}
      </button>
    </form>
  );
}
