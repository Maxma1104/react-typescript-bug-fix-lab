import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { test, expect } from "vitest";
import { SingleSubmitFix } from "./SingleSubmitFix";
import { deferred } from "./test/deferred";

test("prevents duplicate submissions while the first save is pending", async () => {
  const pendingSave = deferred<void>();
  const user = userEvent.setup();

  function VisibleWriteHarness() {
    const [writes, setWrites] = useState(0);
    return (
      <>
        <SingleSubmitFix save={() => {
          setWrites((count) => count + 1);
          return pendingSave.promise;
        }} />
        <output>Writes: {writes}</output>
      </>
    );
  }

  render(<VisibleWriteHarness />);
  const button = screen.getByRole("button", { name: "Save changes" });
  await user.dblClick(button);

  expect(screen.getByText("Writes: 1")).toBeInTheDocument();
  expect(button).toBeDisabled();

  pendingSave.resolve();
  expect(await screen.findByText("Saved safely")).toBeInTheDocument();
});

test("restores the action and explains when saving fails", async () => {
  const user = userEvent.setup();
  render(<SingleSubmitFix save={() => Promise.reject(new Error("offline"))} />);

  await user.click(screen.getByRole("button", { name: "Save changes" }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Save failed. Please try again.");
  expect(screen.getByRole("button", { name: "Save changes" })).toBeEnabled();
});
