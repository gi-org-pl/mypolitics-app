import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizHowItWorksStep } from "./QuizHowItWorksStep";

describe("<QuizHowItWorksStep />", () => {
  describe("given a step", () => {
    it("shows its drawing, name and line", () => {
      render(
        <ol>
          <QuizHowItWorksStep
            icon={<svg data-testid="icon" />}
            title="Odpowiadasz"
            text="Na tezy, w swoim tempie."
          />
        </ol>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "OdpowiadaszNa tezy, w swoim tempie.",
      );
      expect(screen.getByTestId("icon")).toBeInTheDocument();
    });
  });
});
