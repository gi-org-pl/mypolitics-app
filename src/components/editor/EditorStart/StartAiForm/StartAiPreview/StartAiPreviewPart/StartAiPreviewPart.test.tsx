import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiPreviewPart } from "./StartAiPreviewPart";

describe("<StartAiPreviewPart />", () => {
  describe("given a part the quiz has", () => {
    it("is a group named by the part, with its list and how many more", () => {
      renderWithI18n(
        <StartAiPreviewPart name="Pytania" isEmpty={false} more="i jeszcze 4">
          <ol>
            <li>Pytanie?</li>
          </ol>
        </StartAiPreviewPart>,
      );

      const part = screen.getByRole("group", { name: "Pytania" });

      expect(part).toContainElement(screen.getByRole("list"));
      expect(part).toHaveTextContent("i jeszcze 4");
    });
  });

  describe("given a part the quiz has none of", () => {
    it("shows a dash instead of the list", () => {
      renderWithI18n(
        <StartAiPreviewPart name="Wyniki" isEmpty>
          <ul />
        </StartAiPreviewPart>,
      );

      expect(screen.getByRole("group", { name: "Wyniki" })).toHaveTextContent(
        "Wyniki-",
      );
      expect(screen.queryByRole("list")).toBeNull();
    });
  });
});
