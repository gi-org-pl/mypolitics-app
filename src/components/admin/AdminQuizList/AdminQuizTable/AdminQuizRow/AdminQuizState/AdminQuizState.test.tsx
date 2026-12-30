import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizState } from "./AdminQuizState";

const LIVE = { status: "PUBLISHED", isPublic: true } as const;

describe("<AdminQuizState />", () => {
  describe("given a status and no new version", () => {
    it("shows the status alone", () => {
      renderWithI18n(
        <AdminQuizState quiz={LIVE} isStatusShown hasNewVersion={false} />,
      );

      expect(screen.getByText("Opublikowany")).toBeInTheDocument();
      expect(screen.queryByText("Nowa wersja")).not.toBeInTheDocument();
    });
  });

  describe("given a new version that waits", () => {
    it("marks it beside the status", () => {
      renderWithI18n(
        <AdminQuizState quiz={LIVE} isStatusShown hasNewVersion />,
      );

      expect(screen.getByText("Opublikowany")).toBeInTheDocument();
      expect(screen.getByText("Nowa wersja")).toBeInTheDocument();
    });
  });

  describe("given a tab of one status", () => {
    it("shows only the mark of a new version", () => {
      renderWithI18n(
        <AdminQuizState quiz={LIVE} isStatusShown={false} hasNewVersion />,
      );

      expect(screen.queryByText("Opublikowany")).not.toBeInTheDocument();
      expect(screen.getByText("Nowa wersja")).toBeInTheDocument();
    });

    it("is not there without one", () => {
      const { container } = renderWithI18n(
        <AdminQuizState
          quiz={LIVE}
          isStatusShown={false}
          hasNewVersion={false}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
