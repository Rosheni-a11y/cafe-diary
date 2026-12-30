import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import App from "./App.jsx";

test("shows the name of the diary", () => {
  render(<App />);

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toBe("My Sri Lanka Cafe Diary");
});
