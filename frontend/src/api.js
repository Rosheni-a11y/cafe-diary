const TIMEOUT_MS = 15_000;

export async function fetchCafes() {
  const response = await fetch("/api/cafes", {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`The API answered with status ${response.status}`);
  }
  return response.json();
}
