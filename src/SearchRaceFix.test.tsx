import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";
import { SearchRaceFix, type SearchResult } from "./SearchRaceFix";
import { deferred } from "./test/deferred";

test("keeps the newest search result when an older request finishes last", async () => {
  const oldRequest = deferred<SearchResult[]>();
  const newRequest = deferred<SearchResult[]>();
  const search = vi.fn((query: string) =>
    query === "re" ? oldRequest.promise : newRequest.promise,
  );
  const user = userEvent.setup();

  render(<SearchRaceFix search={search} />);
  await user.type(screen.getByRole("searchbox"), "re");
  await user.type(screen.getByRole("searchbox"), "act");

  newRequest.resolve([{ id: "react", label: "React" }]);
  expect(await screen.findByText("React")).toBeInTheDocument();

  oldRequest.resolve([{ id: "redux", label: "Redux" }]);
  await Promise.resolve();
  expect(screen.queryByText("Redux")).not.toBeInTheDocument();
  expect(screen.getByText("React")).toBeInTheDocument();
});

test("keeps results empty when a pending search finishes after the query is cleared", async () => {
  const pendingRequest = deferred<SearchResult[]>();
  const user = userEvent.setup();

  render(<SearchRaceFix search={() => pendingRequest.promise} />);
  const searchbox = screen.getByRole("searchbox");
  await user.type(searchbox, "react");
  await user.clear(searchbox);

  pendingRequest.resolve([{ id: "react", label: "React" }]);
  await Promise.resolve();
  expect(screen.queryByText("React")).not.toBeInTheDocument();
});
