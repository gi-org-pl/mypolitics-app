import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { useInternalLinkNavigation } from "./useInternalLinkNavigation";

const HTML = [
  '<p>Zobacz <a href="/privacy">politykę</a>,',
  '<a href="https://uodo.gov.pl/">UODO</a>,',
  '<a href="mailto:biuro@mypolitics.pl">e-mail</a>,',
  '<a href="#cele">cele</a>,',
  '<a href="//example.org/x">inny host</a>,',
  '<a href="/terms" target="_blank">nowa karta</a>',
  'i <a href="/gdpr"><em>dane</em></a>.</p>',
].join(" ");

const Text = () => {
  const onClick = useInternalLinkNavigation();

  return <div onClick={onClick} dangerouslySetInnerHTML={{ __html: HTML }} />;
};

const renderText = () => {
  const router = createMemoryRouter(
    [
      { path: "/terms", element: <Text /> },
      { path: "*", element: <p>Inna strona</p> },
    ],
    { initialEntries: ["/terms"] },
  );

  render(<RouterProvider router={router} />);

  return router;
};

describe("useInternalLinkNavigation()", () => {
  describe("when a link to a page of the app is clicked", () => {
    it("opens the page inside the app", () => {
      const router = renderText();

      const isDefault = fireEvent.click(
        screen.getByRole("link", { name: "politykę" }),
      );

      expect(isDefault).toBe(false);
      expect(router.state.location.pathname).toBe("/privacy");
    });

    it("also when the click lands on text inside the link", () => {
      const router = renderText();

      fireEvent.click(screen.getByText("dane"));

      expect(router.state.location.pathname).toBe("/gdpr");
    });
  });

  describe("when another kind of link is clicked", () => {
    it.each([
      "UODO",
      "e-mail",
      "cele",
      "inny host",
      "nowa karta",
    ])("leaves %s to the browser", (name) => {
      const router = renderText();

      const isDefault = fireEvent.click(screen.getByRole("link", { name }));

      expect(isDefault).toBe(true);
      expect(router.state.location.pathname).toBe("/terms");
    });
  });

  describe("when a link of the app is clicked in another way", () => {
    it.each([
      { ctrlKey: true },
      { metaKey: true },
      { shiftKey: true },
      { altKey: true },
      { button: 1 },
    ])("leaves the click %j to the browser", (init) => {
      const router = renderText();

      const isDefault = fireEvent.click(
        screen.getByRole("link", { name: "politykę" }),
        init,
      );

      expect(isDefault).toBe(true);
      expect(router.state.location.pathname).toBe("/terms");
    });
  });

  describe("when the click lands outside a link", () => {
    it("does nothing", () => {
      const router = renderText();

      expect(fireEvent.click(screen.getByText(/Zobacz/))).toBe(true);
      expect(router.state.location.pathname).toBe("/terms");
    });
  });
});
