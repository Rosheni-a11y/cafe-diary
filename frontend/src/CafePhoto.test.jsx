import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { findAllPhotos, findPhoto } from "./photos.js";
import CafePhoto from "./CafePhoto.jsx";

test("shows the photo with its description", () => {
  render(
    <CafePhoto photo={{ url: "/cat.webp", description: "A sleepy cat" }} />,
  );

  const photo = screen.getByRole("img", { name: "A sleepy cat" });
  expect(photo.getAttribute("src")).toBe("/cat.webp");
  expect(screen.queryByText("Photo coming soon")).toBeNull();
});

test("every photo says what it shows", () => {
  const photos = findAllPhotos("neko-and-kopi");

  expect(photos.length).toBeGreaterThan(1);
  expect(photos.every(({ description }) => description)).toBe(true);
  expect(findAllPhotos("a-cafe-without-photos")).toEqual([]);
});

test("says so when there is no photo yet", () => {
  render(<CafePhoto photo={findPhoto("a-cafe-without-photos")} />);

  expect(screen.getByText("Photo coming soon")).toBeTruthy();
  expect(screen.queryByRole("img")).toBeNull();
});
