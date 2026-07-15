import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect } from "vitest";
import { FilteredPaginationFix } from "./FilteredPaginationFix";

test("returns to a valid page when filtering shrinks the result set", async () => {
  const user = userEvent.setup();
  render(
    <FilteredPaginationFix
      items={["React", "Redux", "Router", "TypeScript", "Vitest"]}
      pageSize={2}
    />,
  );

  await user.click(screen.getByRole("button", { name: "Next page" }));
  await user.click(screen.getByRole("button", { name: "Next page" }));
  expect(screen.getByText("Page 3 of 3")).toBeInTheDocument();

  await user.type(screen.getByRole("searchbox"), "React");
  expect(screen.getByText("Page 1 of 1")).toBeInTheDocument();
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.queryByText("No results on this page")).not.toBeInTheDocument();
});
