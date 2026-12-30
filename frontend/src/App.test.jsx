import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import App from "./App.jsx";

// Made-up cafes, so tests never need the real API.
const cafe = {
  id: 1,
  name: "Test Cafe",
  area: "Test Road",
  price_lkr: 1500,
  my_note: "Nice corner seat",
};

function answer(body, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("shows each cafe with its name, area, price and note", async () => {
  fetch.mockResolvedValue(answer([cafe, { ...cafe, id: 2, name: "Cafe Two" }]));

  render(<App />);

  expect(
    await screen.findByRole("heading", { name: "Test Cafe" }),
  ).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Cafe Two" })).toBeTruthy();
  expect(screen.getAllByText("Test Road")).toHaveLength(2);
  expect(screen.getAllByText("Around LKR 1,500 per person")).toHaveLength(2);
  expect(screen.getAllByText("Nice corner seat")).toHaveLength(2);
});

test("says when a price is unknown", async () => {
  fetch.mockResolvedValue(answer([{ ...cafe, price_lkr: null }]));

  render(<App />);

  expect(await screen.findByText("Price unknown")).toBeTruthy();
});

test("shows a message while the cafes load", () => {
  fetch.mockReturnValue(new Promise(() => {}));

  render(<App />);

  expect(screen.getByRole("status").textContent).toBe("Opening the diary...");
});

test("says when there are no cafes", async () => {
  fetch.mockResolvedValue(answer([]));

  render(<App />);

  expect(await screen.findByText(/no cafes in the diary/)).toBeTruthy();
});

test("shows an error, and Try again loads the cafes", async () => {
  fetch.mockResolvedValueOnce(answer({}, 500));
  fetch.mockResolvedValueOnce(answer([cafe]));

  render(<App />);
  expect((await screen.findByRole("alert")).textContent).toMatch(/didn’t load/);
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(
    await screen.findByRole("heading", { name: "Test Cafe" }),
  ).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
});
