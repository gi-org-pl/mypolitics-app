import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SceneStage } from "./SceneStage";

describe("<SceneStage />", () => {
  describe("given a picture of the sample answers", () => {
    it("says so", () => {
      renderWithI18n(<SceneStage isOwn={false}>Obraz</SceneStage>);

      expect(screen.getByText("Przykładowe odpowiedzi")).toBeInTheDocument();
    });
  });

  describe("given a picture of the reader's answers", () => {
    it("says so", () => {
      renderWithI18n(<SceneStage isOwn>Obraz</SceneStage>);

      expect(screen.getByText("Twoje odpowiedzi")).toBeInTheDocument();
    });
  });
});
