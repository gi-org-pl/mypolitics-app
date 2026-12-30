import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SceneStage } from "./SceneStage";

describe("<SceneStage />", () => {
  describe("given a picture of the sample answers", () => {
    it("says so to a screen reader", () => {
      renderWithI18n(<SceneStage isOwn={false}>Obraz</SceneStage>);

      expect(screen.getByText("Przykładowe odpowiedzi")).toHaveClass("sr-only");
    });
  });

  describe("given a picture of the reader's answers", () => {
    it("says so to a screen reader", () => {
      renderWithI18n(<SceneStage isOwn>Obraz</SceneStage>);

      expect(screen.getByText("Twoje odpowiedzi")).toHaveClass("sr-only");
    });
  });

  describe("given a picture of no answers", () => {
    it("has the picture alone", () => {
      const { container } = renderWithI18n(<SceneStage>Obraz</SceneStage>);

      expect(container).toHaveTextContent(/^Obraz$/);
    });
  });
});
