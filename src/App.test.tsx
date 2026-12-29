import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "@/App";
import { mockScores } from "@/mockData/mockScores";

const [pebble, stAndrews, augusta] = mockScores.map((entry) => entry.courseName);

afterEach(() => localStorage.clear());

describe("sorting entries", () => {
  it.each([
    { sortBy: "Date", order: "Ascending", expected: [pebble, stAndrews, augusta] },
    { sortBy: "Date", order: "Descending", expected: [augusta, stAndrews, pebble] },
    { sortBy: "Score", order: "Ascending", expected: [stAndrews, augusta, pebble] },
    { sortBy: "Score", order: "Descending", expected: [pebble, augusta, stAndrews] },
    { sortBy: "Course", order: "Ascending", expected: [augusta, pebble, stAndrews] },
    { sortBy: "Course", order: "Descending", expected: [stAndrews, pebble, augusta] },
  ])("sorts by $sortBy, $order", async ({ sortBy, order, expected }) => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("combobox", { name: /Sort By/, hidden: false }));
    await user.click(await screen.findByRole("option", { name: sortBy, hidden: false }));
    await user.click(screen.getByRole("combobox", { name: /Sort Order/, hidden: false }));
    await user.click(await screen.findByRole("option", { name: order, hidden: false }));

    // Render, pick both dropdowns
    const courseInputs = screen.getAllByDisplayValue((value) => expected.includes(value));
    expect(courseInputs.map((input) => (input as HTMLInputElement).value)).toEqual(expected);
  });
});

describe("persisting entries", () => {
  it("restores edited entries after a refresh", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Edit the first row
    const courseInput = screen.getByDisplayValue(pebble);
    await user.clear(courseInput);
    await user.type(courseInput, "Torrey Pines");

    const dateInput = screen.getAllByPlaceholderText("June 01, 2025")[0];
    await user.clear(dateInput);
    await user.type(dateInput, "06/01/2025");
    await user.tab();

    // Refresh
    unmount();
    render(<App />);

    expect(screen.getByDisplayValue("Torrey Pines")).toBeDefined();
    expect(screen.getByDisplayValue("06/01/2025")).toBeDefined();
    expect(screen.queryByDisplayValue(pebble)).toBeNull();
  });
});
