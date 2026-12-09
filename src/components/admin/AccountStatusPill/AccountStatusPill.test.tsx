import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AccountStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AccountStatusPill } from "./AccountStatusPill";

describe("<AccountStatusPill />", () => {
  it.each<[AccountStatus, string]>([
    ["ACTIVE", "Aktywne"],
    ["SUSPENDED", "Zawieszone"],
  ])("names %s as %s", (status, label) => {
    renderWithI18n(<AccountStatusPill status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
