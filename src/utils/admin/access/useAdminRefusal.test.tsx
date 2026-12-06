import { render } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminOutletContext, AdminRefusal } from "@/types/admin";

import { useAdminRefusal } from "./useAdminRefusal";

const Part = ({ refusal }: { refusal?: AdminRefusal }) => {
  useAdminRefusal(refusal);

  return null;
};

// The part inside a layout that hands it the context, or alone.
const renderPart = (
  refusal: AdminRefusal | undefined,
  context?: AdminOutletContext,
) =>
  render(
    <RouterProvider
      router={createMemoryRouter(
        context
          ? [
              {
                path: "/",
                element: <Outlet context={context} />,
                children: [
                  { index: true, element: <Part refusal={refusal} /> },
                ],
              },
            ]
          : [{ path: "/", element: <Part refusal={refusal} /> }],
      )}
    />,
  );

describe("useAdminRefusal()", () => {
  describe("given a refusal", () => {
    it("hands it to the layout", () => {
      const onRefusal = vi.fn();

      renderPart("signed-out", { onRefusal });

      expect(onRefusal).toHaveBeenCalledWith("signed-out");
    });
  });

  describe("given no refusal", () => {
    it("hands nothing", () => {
      const onRefusal = vi.fn();

      renderPart(undefined, { onRefusal });

      expect(onRefusal).not.toHaveBeenCalled();
    });
  });

  describe("outside the layout", () => {
    it("does nothing", () => {
      expect(() => renderPart("forbidden")).not.toThrow();
    });
  });
});
