import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EduPlaceholder } from "./EduPlaceholder";

describe("<EduPlaceholder />", () => {
  describe("given what belongs there", () => {
    it("names the material and who makes it", () => {
      render(
        <EduPlaceholder
          title="Plakat edukacyjny"
          note="Do zaprojektowania przez grafika."
        />,
      );

      expect(screen.getByText("Plakat edukacyjny")).toBeInTheDocument();
      expect(
        screen.getByText("Do zaprojektowania przez grafika."),
      ).toBeInTheDocument();
    });
  });
});
