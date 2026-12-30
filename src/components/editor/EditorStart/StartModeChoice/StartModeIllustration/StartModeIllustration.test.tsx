import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartModeIllustration } from "./StartModeIllustration";

describe("<StartModeIllustration />", () => {
  describe.each(["blank", "ai", "copy", "file"] as const)(
    "given the %s way",
    (mode) => {
      it("is decoration only, hidden from assistive technology", () => {
        const { container } = renderWithI18n(
          <StartModeIllustration mode={mode} />,
        );

        expect(container.firstElementChild).toHaveAttribute(
          "aria-hidden",
          "true",
        );
        expect(container).toHaveTextContent("");
      });
    },
  );

  describe("given the blank way", () => {
    it("draws an empty dashed page with a plus", () => {
      const { container } = renderWithI18n(
        <StartModeIllustration mode="blank" />,
      );

      expect(
        container.querySelector("rect[stroke-dasharray]"),
      ).toBeInTheDocument();
      expect(container.querySelectorAll("path")).toHaveLength(1);
    });
  });

  describe("given a small picture", () => {
    it("stands on a 56 px tile instead of the 72 px one", () => {
      const { container, rerender } = renderWithI18n(
        <StartModeIllustration mode="ai" isSmall />,
      );

      expect(container.firstElementChild).toHaveClass("size-14");

      rerender(<StartModeIllustration mode="ai" />);

      expect(container.firstElementChild).toHaveClass("size-18");
    });
  });

  describe("given the copy way", () => {
    it("draws two pages, one over the other", () => {
      const { container } = renderWithI18n(
        <StartModeIllustration mode="copy" />,
      );

      expect(container.querySelector("svg")).not.toBeInTheDocument();
      expect(container.querySelectorAll(".absolute")).toHaveLength(4);
    });
  });

  describe("given the AI way", () => {
    it("draws a speech bubble with a spark in it", () => {
      const { container } = renderWithI18n(<StartModeIllustration mode="ai" />);

      expect(container.querySelectorAll("svg path")).toHaveLength(2);
      expect(container.querySelector(".fill-current")).toBeInTheDocument();
    });
  });

  describe("given the file way", () => {
    it("draws a page with an arrow", () => {
      const { container } = renderWithI18n(
        <StartModeIllustration mode="file" />,
      );

      expect(container.querySelector("svg")).toBeInTheDocument();
      expect(container.querySelector(".absolute")).not.toBeInTheDocument();
    });
  });
});
