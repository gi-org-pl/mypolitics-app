import { fireEvent, screen } from "@testing-library/react";
import { Link } from "react-router";
import { describe, expect, it } from "vitest";

import { renderInRoutes } from "./renderInRoutes";

describe("renderInRoutes()", () => {
  describe("given an element with a link to one of the pages", () => {
    it("renders the element, and the page says where it was reached", async () => {
      renderInRoutes(<Link to="/quizzes/abc">Go</Link>, ["/quizzes/:slug"]);

      fireEvent.click(screen.getByRole("link", { name: "Go" }));

      expect(
        await screen.findByText("Arrived at /quizzes/abc"),
      ).toBeInTheDocument();
    });
  });

  describe("given another address to start from", () => {
    it("renders the element there", () => {
      renderInRoutes(<p>Here</p>, [], "/somewhere");

      expect(screen.getByText("Here")).toBeInTheDocument();
    });
  });
});
