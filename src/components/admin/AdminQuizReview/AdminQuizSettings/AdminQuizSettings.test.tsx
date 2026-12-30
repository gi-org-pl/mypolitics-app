import { screen } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizSettings } from "./AdminQuizSettings";
import type { AdminQuizSettingsProps } from "./AdminQuizSettings.types";

const setup = (props: Partial<AdminQuizSettingsProps> = {}) => {
  const addressesRef = createRef<HTMLDivElement>();

  renderWithI18n(
    <MemoryRouter>
      <AdminQuizSettings
        slugs={{ slugs: ["woda"], isSaving: false, onChange: vi.fn() }}
        addressesRef={addressesRef}
        authors={[]}
        tags={{ tags: [], onToggle: vi.fn() }}
        {...props}
      />
    </MemoryRouter>,
  );

  return { addressesRef };
};

describe("<AdminQuizSettings />", () => {
  describe("given a reviewer who is not an admin", () => {
    it("has the addresses, the authors and the tags, and no type", () => {
      const { addressesRef } = setup();

      expect(addressesRef.current).toContainElement(
        screen.getByRole("region", { name: "Adresy" }),
      );
      expect(
        screen.getByRole("region", { name: /^Autorzy/ }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Tagi specjalne" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Rodzaj quizu" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an admin", () => {
    it("has the type too", () => {
      setup({
        type: {
          type: "COMMUNITY",
          isLocked: false,
          isSaving: false,
          onChange: vi.fn(),
          onSendAgain: vi.fn(),
        },
      });

      expect(
        screen.getByRole("region", { name: "Rodzaj quizu" }),
      ).toBeInTheDocument();
    });
  });
});
