import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { MyQuizActionLabel } from "./MyQuizActionLabel";

describe("<MyQuizActionLabel />", () => {
  describe("given a quiz that opens in the editor", () => {
    it("is a link", () => {
      renderInRoutes(
        <MyQuizActionLabel
          action={{ kind: "open", to: "/editor/d1" }}
          onCopy={vi.fn()}
        >
          Klimat
        </MyQuizActionLabel>,
        ["/editor"],
      );

      expect(screen.getByRole("link", { name: "Klimat" })).toHaveAttribute(
        "href",
        "/editor/d1",
      );
    });
  });

  describe("given a quiz to copy first", () => {
    it("is a button that copies it", () => {
      const onCopy = vi.fn();

      renderInRoutes(
        <MyQuizActionLabel
          action={{ kind: "copy", quizId: "a1" }}
          onCopy={onCopy}
        >
          Klimat
        </MyQuizActionLabel>,
        ["/editor"],
      );
      fireEvent.click(screen.getByRole("button", { name: "Klimat" }));

      expect(onCopy).toHaveBeenCalledWith("a1");
    });
  });

  describe("given a quiz with nothing to open", () => {
    it("is only words", () => {
      renderInRoutes(
        <MyQuizActionLabel onCopy={vi.fn()}>Klimat</MyQuizActionLabel>,
        ["/editor"],
      );

      expect(screen.getByText("Klimat")).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });
});
