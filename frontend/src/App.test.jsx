import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import App from "./App.jsx";

// Made-up cafes, so tests never need the real API.
const cafe = {
  id: 1,
  name: "Test & Cafe",
  area: "Test Road",
  price_lkr: 1500,
  moods: ["study", "chill"],
  wifi: true,
  plugs: false,
  quiet: null,
  ac: true,
  indoor: true,
  my_note: "Nice corner seat",
};
const cafes = [cafe, { ...cafe, id: 2, name: "Cafe Two" }];

function answer(body, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

function openPage(address) {
  window.history.replaceState(null, "", address);
  return render(<App />);
}

function press(name) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function follow(name) {
  fireEvent.click(screen.getByRole("link", { name }));
}

/** Drags the top card sideways, then lets go, like a finger or a mouse. */
function drag(name, distance) {
  const card = screen.getByRole("link", { name });
  const pointer = { pointerId: 1, isPrimary: true, button: 0 };
  fireEvent.pointerDown(card, { ...pointer, buttons: 1, clientX: 200 });
  fireEvent.pointerMove(card, {
    ...pointer,
    buttons: 1,
    clientX: 200 + distance,
  });
  fireEvent.pointerUp(card, { ...pointer, clientX: 200 + distance });
  // A mouse also sends a click when it lets go.
  fireEvent.click(card, { detail: 1 });
}

/** jsdom has no screen size, so each test says which screen it is on. */
function setScreen({ phone }) {
  vi.stubGlobal("matchMedia", () => ({
    matches: phone,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

function counter() {
  return screen.getByRole("status").textContent;
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  vi.stubGlobal("scrollTo", vi.fn());
  setScreen({ phone: false });
  // jsdom doesn't have these two.
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  fetch.mockImplementation(async () => answer(cafes));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("the landing page leads to the deck of cafes", async () => {
  openPage("/");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "The Corner Seat",
  );
  expect(document.title).toBe("The Corner Seat | My Sri Lanka Cafe Diary");

  follow("Explore");

  expect(await screen.findByRole("heading", { name: "Explore" })).toBeTruthy();
  expect(counter()).toBe("1 of 2: Test & Cafe");
});

test("the bill on the landing page counts the cafes", async () => {
  openPage("/");

  expect(await screen.findByText("Cafes so far: 2")).toBeTruthy();
  expect(screen.getByRole("list", { name: "My usual order" })).toBeTruthy();
  expect(screen.queryByText(/Cafe Two/)).toBeNull();
});

test("the landing page works without the count if the cafes don't load", async () => {
  fetch.mockImplementation(async () => answer({}, 500));
  openPage("/");
  await act(async () => {});

  expect(screen.queryByText(/Cafes so far/)).toBeNull();
  expect(screen.getByRole("link", { name: "Explore" })).toBeTruthy();
});

test("Next cafe and Previous move through the deck and go round", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  press("Next cafe");
  expect(counter()).toBe("2 of 2: Cafe Two");
  press("Next cafe");
  expect(counter()).toBe("1 of 2: Test & Cafe");
  press("Previous");
  expect(counter()).toBe("2 of 2: Cafe Two");
});

test.each([
  ["left", -120],
  ["right", 120],
])("a swipe to the %s sends the top card to the back", async (_, distance) => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  drag(/Test & Cafe/, distance);

  expect(counter()).toBe("2 of 2: Cafe Two");
  expect(window.location.pathname).toBe("/explore");
});

test("a small drag changes nothing and doesn't open the cafe", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  drag(/Test & Cafe/, 30);

  expect(counter()).toBe("1 of 2: Test & Cafe");
  expect(window.location.pathname).toBe("/explore");
});

test("a tap with a little wobble still opens the cafe", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  drag(/Test & Cafe/, 4);

  expect(window.location.pathname).toBe("/cafes/test-and-cafe");
});

test("the keyboard still opens a cafe after a drag", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  drag(/Test & Cafe/, 30);
  fireEvent.click(screen.getByRole("link", { name: /Test & Cafe/ }), {
    detail: 0,
  });

  expect(window.location.pathname).toBe("/cafes/test-and-cafe");
});

test("the cards show the price, or say that it is unknown", async () => {
  fetch.mockImplementation(async () =>
    answer([cafe, { ...cafe, id: 2, name: "Cafe Two", price_lkr: null }]),
  );
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  const [first, second] = screen.getAllByRole("listitem");
  expect(within(first).getByText(/LKR 1,500/)).toBeTruthy();
  expect(within(second).getByText("Price unknown")).toBeTruthy();
});

test("only the top card can be used", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  const cards = screen.getAllByRole("listitem");
  expect(cards.map((card) => card.hasAttribute("inert"))).toEqual([
    false,
    true,
  ]);
});

test("one cafe has no Next or Previous button", async () => {
  fetch.mockImplementation(async () => answer([cafe]));
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  expect(counter()).toBe("1 of 1: Test & Cafe");
  expect(screen.queryByRole("button")).toBeNull();
});

test("a card opens its cafe, and going back shows the same card", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });
  press("Next cafe");

  follow(/Cafe Two/);
  expect(window.location.pathname).toBe("/cafes/cafe-two");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Cafe Two",
  );

  follow("Back to the cafes");
  expect(counter()).toBe("2 of 2: Cafe Two");
});

test("the browser's Back button also returns to the same card", async () => {
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });
  press("Next cafe");
  follow(/Cafe Two/);

  await act(async () => {
    window.history.back();
    await new Promise((resolve) =>
      window.addEventListener("popstate", resolve, { once: true }),
    );
  });

  expect(counter()).toBe("2 of 2: Cafe Two");
});

test("a phone shows every cafe along the path, without deck buttons", async () => {
  setScreen({ phone: true });
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  const cards = screen.getAllByRole("listitem");
  expect(
    cards.map((card) => within(card).getByRole("link").getAttribute("href")),
  ).toEqual(["/cafes/test-and-cafe", "/cafes/cafe-two"]);
  expect(cards.some((card) => card.hasAttribute("inert"))).toBe(false);
  expect(screen.queryByRole("button")).toBeNull();
});

test.each([
  ["the back link", () => follow("Back to the cafes")],
  ["the browser's Back button", () => window.history.back()],
])("on a phone, %s returns to the same card", async (_, goBack) => {
  setScreen({ phone: true });
  openPage("/explore");
  await screen.findByRole("heading", { name: "Explore" });

  follow(/Cafe Two/);
  expect(window.location.pathname).toBe("/cafes/cafe-two");
  goBack();

  const scrolled = Element.prototype.scrollIntoView;
  await waitFor(() => expect(scrolled).toHaveBeenCalledOnce());
  expect(scrolled.mock.contexts[0].textContent).toMatch(/Cafe Two/);
});

test("a cafe's own link shows all its details", async () => {
  openPage("/cafes/test-and-cafe");
  await screen.findByRole("heading", { name: "Test & Cafe" });

  expect(document.title).toBe("Test & Cafe | The Corner Seat");
  expect(screen.getByText("Test Road")).toBeTruthy();
  expect(screen.getByText("Nice corner seat")).toBeTruthy();
  const linesOf = (name) =>
    within(screen.getByRole("list", { name }))
      .getAllByRole("listitem")
      .map((line) => line.textContent);
  expect(linesOf("Good for")).toEqual(["study", "chill"]);
  expect(linesOf("Around how much?")).toEqual([
    "1 person LKR 1,500",
    "2 people LKR 3,000",
  ]);
  const fact = (label) => screen.getByText(label).nextSibling.textContent;
  expect(fact("WiFi")).toBe("Yes");
  expect(fact("Plugs")).toBe("No");
  expect(fact("Quiet")).toBe("Unknown");
});

test("says when a price is unknown", async () => {
  fetch.mockImplementation(async () => answer([{ ...cafe, price_lkr: null }]));
  openPage("/cafes/test-and-cafe");

  expect(await screen.findByText("Price unknown")).toBeTruthy();
});

test("two cafes with the same name get different links", async () => {
  fetch.mockImplementation(async () => answer([cafe, { ...cafe, id: 7 }]));
  openPage("/cafes/test-and-cafe-7");

  expect(await screen.findByRole("heading", { level: 1 })).toHaveProperty(
    "textContent",
    "Test & Cafe",
  );
});

test("explains when a cafe or page doesn't exist", async () => {
  const page = openPage("/cafes/nowhere");
  expect(await screen.findByText("This cafe isn’t in the diary")).toBeTruthy();
  page.unmount();

  openPage("/nothing");
  expect(await screen.findByText("This page doesn’t exist")).toBeTruthy();
});

test("shows a message while the cafes load", () => {
  fetch.mockReturnValue(new Promise(() => {}));

  openPage("/explore");

  expect(screen.getByRole("status").textContent).toBe("Opening the diary...");
});

test("says when there are no cafes", async () => {
  fetch.mockImplementation(async () => answer([]));

  openPage("/explore");

  expect(await screen.findByText(/no cafes in the diary/)).toBeTruthy();
});

test("shows an error, and Try again loads the cafes", async () => {
  fetch.mockResolvedValueOnce(answer({}, 500));

  openPage("/explore");
  expect((await screen.findByRole("alert")).textContent).toMatch(/didn’t load/);
  press("Try again");

  expect(await screen.findByRole("heading", { name: "Explore" })).toBeTruthy();
  expect(screen.queryByRole("alert")).toBeNull();
});
