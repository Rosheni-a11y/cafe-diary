import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import Reviews from "./Reviews.jsx";

const cafe = { id: 7, google_reviews_url: null, map_url: null };
const review = {
  id: 1,
  nickname: "Visitor",
  stars: 4,
  comment: "<b>Nice</b> cats",
  written_on: "2026-12-31",
};

let savedReviews;
let sendStatus;
let botCheck;

// The website loads Cloudflare's script only once, so all tests share this one.
const turnstile = {
  render: vi.fn((_, options) => {
    botCheck = options;
    return "widget";
  }),
  remove: vi.fn(),
};

beforeEach(() => {
  savedReviews = [];
  sendStatus = 201;
  vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "test-key");
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_, { method } = {}) =>
      method === "POST"
        ? new Response("{}", { status: sendStatus })
        : new Response(JSON.stringify(savedReviews)),
    ),
  );
  // Cloudflare's script never loads in a test. This one is ready at once.
  turnstile.render.mockClear();
  vi.stubGlobal("turnstile", turnstile);
  vi.spyOn(document.head, "append").mockImplementation((script) =>
    script.onload(),
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function openReviews() {
  render(<Reviews cafe={cafe} />);
  await act(async () => {});
}

function writeReview() {
  fireEvent.change(screen.getByLabelText("Your nickname"), {
    target: { value: "Cat fan" },
  });
  fireEvent.click(screen.getByLabelText("5 stars"));
  fireEvent.change(screen.getByLabelText("Your review"), {
    target: { value: "Lovely" },
  });
  act(() => botCheck.callback("a-token"));
}

const sendButton = () => screen.getByRole("button", { name: "Send my review" });

async function send() {
  await act(async () => fireEvent.click(sendButton()));
}

test("shows approved reviews, and code in them is only text", async () => {
  savedReviews = [review];
  await openReviews();

  expect(screen.getByText("<b>Nice</b> cats")).toBeTruthy();
  expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeTruthy();
  expect(screen.getByText("31 December 2026")).toBeTruthy();
});

test("a visitor can send a review, and hears that it waits", async () => {
  await openReviews();
  expect(screen.getByText("No reviews here yet.")).toBeTruthy();
  // Nothing can be sent before the bot check is done.
  expect(sendButton().disabled).toBe(true);

  writeReview();
  await send();

  const [address, options] = fetch.mock.calls.at(-1);
  expect(address).toBe("/api/cafes/7/reviews");
  expect(JSON.parse(options.body)).toEqual({
    nickname: "Cat fan",
    stars: 5,
    comment: "Lovely",
    bot_check_token: "a-token",
  });
  expect(screen.getByRole("status").textContent).toMatch(/Thank you/);
});

test("a problem keeps the text and asks for a new bot check", async () => {
  sendStatus = 503;
  await openReviews();
  writeReview();
  await send();

  expect(screen.getByRole("alert").textContent).toMatch(/wasn’t sent/);
  expect(screen.getByLabelText("Your review").value).toBe("Lovely");
  expect(turnstile.render).toHaveBeenCalledTimes(2);
  expect(sendButton().disabled).toBe(true);
});

test("there is no form without a key for the bot check", async () => {
  vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "");
  await openReviews();

  expect(screen.queryByRole("button", { name: "Send my review" })).toBeNull();
});

test("says when the reviews didn't load, and can try again", async () => {
  fetch.mockResolvedValueOnce(new Response("", { status: 500 }));
  savedReviews = [review];
  await openReviews();
  expect(screen.getByRole("alert").textContent).toMatch(/didn’t load/);

  await act(async () =>
    fireEvent.click(screen.getByRole("button", { name: "Try again" })),
  );

  expect(screen.getByText("<b>Nice</b> cats")).toBeTruthy();
});
