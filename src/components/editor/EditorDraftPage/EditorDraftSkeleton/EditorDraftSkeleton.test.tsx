import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorDraftSkeleton } from "./EditorDraftSkeleton";

describe("<EditorDraftSkeleton />", () => {
  describe("while the draft is read", () => {
    it("announces the reading and is busy", () => {
      const { container } = renderWithI18n(<EditorDraftSkeleton />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie szkicu…",
      );
      expect(container.firstChild).toHaveAttribute("aria-busy", "true");
    });
  });
});
