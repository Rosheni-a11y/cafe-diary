import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { findPhoto } from "./photos.js";
import CafePhoto from "./CafePhoto.jsx";

test("shows the photo with its description", () => {
  render(
    <CafePhoto photo={{ url: "/cat.webp", description: "A sleepy cat" }} />,
  );

  const photo = screen.getByRole("img", { name: "A sleepy cat" });
  expect(photo.getAttribute("src")).toBe("/cat.webp");
  expect(screen.queryByText("Photo coming soon")).toBeNull();
});

test("says so when there is no photo yet", () => {
  render(<CafePhoto photo={findPhoto("a-cafe-without-photos")} />);

  expect(screen.getByText("Photo coming soon")).toBeTruthy();
  expect(screen.queryByRole("img")).toBeNull();
});
