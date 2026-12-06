import { readFileSync } from "node:fs";
import path from "node:path";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardImage } from "./QuizCardImage";
import {
  EMPTY_IMAGE_SOURCE,
  IMAGE_HIDDEN_ON_WIDE_SCREEN_CLASS_NAME,
  WIDE_SCREEN_MEDIA,
} from "./QuizCardImage.constants";
import type { QuizCardImageProps } from "./QuizCardImage.types";

const IMAGE_URL = "/assets/lata-90.png";

const renderImage = (props: Partial<QuizCardImageProps> = {}) =>
  render(
    <QuizCardImage
      url={IMAGE_URL}
      isTall={false}
      isHiddenOnWideScreen={false}
      {...props}
    />,
  );

describe("<QuizCardImage />", () => {
  describe("given the address of an image", () => {
    it("renders the image", () => {
      renderImage();

      expect(screen.getByRole("presentation")).toHaveAttribute(
        "src",
        IMAGE_URL,
      );
    });

    it("renders it as decorative: an empty alternative text, and not hidden on top of that", () => {
      renderImage();

      const image = screen.getByRole("presentation");

      expect(image).toHaveAttribute("alt", "");
      expect(image).not.toHaveAttribute("aria-hidden");
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("loads the picture lazily, so it is not downloaded while it is hidden or far from the viewport", () => {
      renderImage();

      expect(screen.getByRole("presentation")).toHaveAttribute(
        "loading",
        "lazy",
      );
    });
  });

  describe("given the picture of the featured card (a priority)", () => {
    it("loads it at once and before the rest, as the largest thing of the first screen", () => {
      renderImage({ isPriority: true });

      const image = screen.getByRole("presentation");

      expect(image).toHaveAttribute("loading", "eager");
      expect(image).toHaveAttribute("fetchpriority", "high");
    });

    it("downloads it on every screen when every screen shows it", () => {
      const { container } = renderImage({ isPriority: true });

      expect(container.querySelector("source")).not.toBeInTheDocument();
    });

    it("gives wide screens an empty source when they hide it, so they do not download it", () => {
      const { container } = renderImage({
        isPriority: true,
        isHiddenOnWideScreen: true,
      });
      const source = container.querySelector("picture > source");

      expect(source).toHaveAttribute("media", WIDE_SCREEN_MEDIA);
      expect(source).toHaveAttribute("srcset", EMPTY_IMAGE_SOURCE);
      expect(screen.getByRole("presentation")).toHaveAttribute(
        "src",
        IMAGE_URL,
      );
    });
  });

  describe("given an open card", () => {
    it("renders the same decorative image", () => {
      renderImage({ isTall: true });

      expect(screen.getByRole("presentation")).toHaveAttribute(
        "src",
        IMAGE_URL,
      );
    });
  });

  describe("given an image that only a narrow screen shows", () => {
    it("is hidden from the wide breakpoint up, in CSS alone", () => {
      renderImage({ isHiddenOnWideScreen: true });

      expect(screen.getByRole("presentation")).toHaveClass(
        IMAGE_HIDDEN_ON_WIDE_SCREEN_CLASS_NAME,
      );
    });

    it("renders the same markup as an image that every width shows", () => {
      renderImage({ isHiddenOnWideScreen: true });

      expect(screen.getByRole("presentation")).toHaveAttribute(
        "src",
        IMAGE_URL,
      );
    });
  });

  describe("the wide screen of its empty source", () => {
    // The source is a media query, the hiding is Tailwind's `md:hidden`: the
    // two have to start at the same width, or a wide screen downloads the
    // hidden picture, or a narrow one loses it.
    it("starts where Tailwind's md breakpoint does, which the app does not change", () => {
      const read = (file: string) =>
        readFileSync(path.join(process.cwd(), file), "utf8");
      const [, tailwindMd] =
        read("node_modules/tailwindcss/theme.css").match(
          /--breakpoint-md:\s*([^;]+);/,
        ) ?? [];

      expect(WIDE_SCREEN_MEDIA).toBe(`(min-width: ${tailwindMd})`);
      expect(read("src/index.css")).not.toMatch(/--breakpoint-md/);
    });
  });
});
