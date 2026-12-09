import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizStatus } from "./MyQuizStatus";

describe("<MyQuizStatus />", () => {
  describe.each([
    ["returned", "Do poprawy"],
    ["draft", "Szkic"],
    ["in-review", "Czeka na sprawdzenie"],
    ["published", "Opublikowany"],
    ["unlisted", "Tylko z linkiem"],
    ["rejected", "Odrzucony"],
    ["removed", "Usunięty"],
    ["replaced", "Starsza wersja"],
  ] as const)("given the status %s", (status, label) => {
    it("names it in the editor's words", () => {
      renderWithI18n(
        <MyQuizStatus status={status} isOnDevice={false} layout="card" />,
      );

      expect(screen.getByText(label)).toBeVisible();
    });
  });

  describe("given a draft of this browser on a card", () => {
    it("adds the outlined mark in words", () => {
      renderWithI18n(<MyQuizStatus status="draft" isOnDevice layout="card" />);

      expect(screen.getByText("Na tym urządzeniu")).toBeVisible();
    });
  });

  describe("given a draft of this browser in a row", () => {
    it("adds the device as an icon that names itself", () => {
      renderWithI18n(<MyQuizStatus status="draft" isOnDevice layout="row" />);

      expect(
        screen.getByRole("img", { name: "Na tym urządzeniu" }),
      ).toBeVisible();
      expect(screen.getByText("Szkic")).toBeVisible();
    });
  });

  describe("given a quiz of the account", () => {
    it.each(["card", "row"] as const)("has no device mark (%s)", (layout) => {
      renderWithI18n(
        <MyQuizStatus status="published" isOnDevice={false} layout={layout} />,
      );

      expect(screen.queryByText("Na tym urządzeniu")).toBeNull();
      expect(screen.queryByRole("img")).toBeNull();
    });
  });
});
