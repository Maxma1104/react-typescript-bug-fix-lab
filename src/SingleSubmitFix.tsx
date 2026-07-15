import { useState } from "react";

type Props = { save: () => Promise<void> };

export function SingleSubmitFix({ save }: Props) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function handleSave() {
    if (status === "saving") return;
    setStatus("saving");
    try {
      await save();
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <button disabled={status === "saving"} onClick={() => void handleSave()}>
        {status === "saving" ? "Saving…" : "Save changes"}
      </button>
      {status === "saved" && <p role="status">Saved safely</p>}
      {status === "error" && <p role="alert">Save failed. Please try again.</p>}
    </div>
  );
}
