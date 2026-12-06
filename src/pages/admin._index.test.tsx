import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import AdminIndexRoute, { meta } from "./admin._index";

describe("the /admin index", () => {
  it("opens the quizzes", () => {
    const router = createMemoryRouter(
      [
        { path: "/admin", element: <AdminIndexRoute /> },
        { path: "/admin/quizzes", element: <p>Lista quizów</p> },
      ],
      { initialEntries: ["/admin"] },
    );
    render(<RouterProvider router={router} />);

    expect(screen.getByText("Lista quizów")).toBeInTheDocument();
  });

  it("is not indexed", () => {
    expect(
      meta({ matches: [] } as unknown as Parameters<typeof meta>[0]),
    ).toContainEqual({ name: "robots", content: "noindex" });
  });
});
