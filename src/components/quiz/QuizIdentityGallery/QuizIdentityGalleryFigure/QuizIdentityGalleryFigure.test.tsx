import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { QuizIdentityGalleryFigure } from "./QuizIdentityGalleryFigure";

describe("<QuizIdentityGalleryFigure />", () => {
  describe("given an identity", () => {
    it("shows its avatar at 96 px over its name", () => {
      render(
        <ul>
          <QuizIdentityGalleryFigure
            orientation={createOrientation("cd", "Centrowy demokrata", {
              imageUrl: "/cd.svg",
              color: "#945BA4",
            })}
          />
        </ul>,
      );

      expect(screen.getByRole("figure")).toHaveTextContent(
        "Centrowy demokrata",
      );
      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-24");
    });
  });

  describe("given an identity with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      render(
        <ul>
          <QuizIdentityGalleryFigure
            orientation={createOrientation("cd", "Centrowy demokrata", {
              imageUrl: "/cd.svg",
              avatar: { kind: "emoji", emoji: "🗽" },
            })}
          />
        </ul>,
      );

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
    });
  });

  describe("given an identity without an avatar", () => {
    it("shows the disc in its colour", () => {
      render(
        <ul>
          <QuizIdentityGalleryFigure
            orientation={createOrientation("x", "Bez awatara", {
              color: "#945BA4",
            })}
          />
        </ul>,
      );

      expect(
        screen.getByTestId("orientation-avatar").querySelector("img"),
      ).toBeNull();
    });
  });
});
