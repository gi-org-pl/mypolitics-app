import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdminDialogFailure } from "./AdminDialogFailure";

describe("<AdminDialogFailure />", () => {
  it("announces the failure", () => {
    render(<AdminDialogFailure text="Nie udało się." />);

    expect(screen.getByRole("alert").textContent).toBe("Nie udało się.");
  });
});
