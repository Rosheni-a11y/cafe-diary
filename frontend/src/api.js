const TIMEOUT_MS = 15_000;

/** An answer that isn't "OK". The status says what went wrong. */
export class ApiError extends Error {
  constructor(status) {
    super(`The API answered with status ${status}`);
    this.status = status;
  }
}

async function request(address, options) {
  const response = await fetch(address, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...options,
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

export function fetchCafes() {
  return request("/api/cafes");
}

export function fetchReviews(cafeId) {
  return request(`/api/cafes/${cafeId}/reviews`);
}

export function sendReview(cafeId, review) {
  return request(`/api/cafes/${cafeId}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
}
