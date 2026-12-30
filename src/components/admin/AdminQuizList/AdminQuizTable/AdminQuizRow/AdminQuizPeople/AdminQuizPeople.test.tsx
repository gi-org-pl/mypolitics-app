import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizPeople } from "./AdminQuizPeople";

describe("<AdminQuizPeople />", () => {
  describe("given the account that sent the quiz", () => {
    it("says that it sent it", () => {
      renderWithI18n(<AdminQuizPeople names={["Alicja Nowak"]} isSender />);

      expect(screen.getByText("Alicja Nowak")).toBeInTheDocument();
      expect(
        screen.getByTitle("Wysłane przez: Alicja Nowak"),
      ).toBeInTheDocument();
    });
  });

  describe("given one name that sent nothing", () => {
    it("shows the name alone", () => {
      renderWithI18n(<AdminQuizPeople names={["myPolitics"]} />);

      expect(screen.getByText("myPolitics")).toBeInTheDocument();
      expect(screen.queryByText("Wysłane przez:")).not.toBeInTheDocument();
    });
  });

  describe("given more names", () => {
    it("shows the first one, counts the others and still names them all", () => {
      renderWithI18n(
        <AdminQuizPeople names={["Alicja Nowak", "Jan Lis", "Ewa Kot"]} />,
      );

      expect(screen.getByText("+2")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Jan Lis, Ewa Kot")).toHaveClass("sr-only");
      expect(
        screen.getByTitle("Alicja Nowak, Jan Lis, Ewa Kot"),
      ).toBeInTheDocument();
    });
  });
});
