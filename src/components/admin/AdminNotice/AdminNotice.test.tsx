import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdminNotice } from "./AdminNotice";

describe("<AdminNotice />", () => {
  it("announces what the last step did", () => {
    render(<AdminNotice text="Konto zawieszone." />);

    expect(screen.getByRole("status").textContent).toBe("Konto zawieszone.");
  });
});
