import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getLibraryAssets } from "@/services/asset-library/client/getLibraryAssets";
import { PARTY_ASSETS } from "@/utils/asset-library/libraryAssets.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPartyChoice } from "./OrientationPartyChoice";

vi.mock("@/services/asset-library/client/getLibraryAssets", () => ({
  getLibraryAssets: vi.fn(),
}));

describe("<OrientationPartyChoice />", () => {
  it("reads the parties again when asked after a failure", async () => {
    vi.mocked(getLibraryAssets)
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValueOnce({ ok: true, assets: PARTY_ASSETS });

    renderWithI18n(
      <OrientationPartyChoice
        name="Razem"
        party=""
        usedParties={[]}
        onChange={vi.fn()}
      />,
    );

    fireEvent.click(
      await screen.findByRole("button", { name: "Spróbuj ponownie" }),
    );

    expect(
      await screen.findAllByRole("button", { name: "Partia Razem" }),
    ).toHaveLength(2); // suggested for the name, and in the list
    expect(screen.getByRole("heading", { name: "Partia" })).toBeInTheDocument();
  });
});
