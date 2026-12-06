import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { TurnstileApi } from "@/types/auth";
import { loadTurnstile } from "@/utils/account/loadTurnstile";

import { TurnstileWidget } from "./TurnstileWidget";

vi.mock("@/utils/account/loadTurnstile", () => ({ loadTurnstile: vi.fn() }));

describe("TurnstileWidget", () => {
  describe("given a site key", () => {
    it("has the widget drawn into its place", async () => {
      const api: TurnstileApi = {
        render: vi.fn().mockReturnValue("widget-1"),
        reset: vi.fn(),
        remove: vi.fn(),
      };
      vi.mocked(loadTurnstile).mockResolvedValue(api);

      const { container } = render(
        <TurnstileWidget
          siteKey="site-key"
          language="pl"
          resetKey={0}
          onTokenChange={vi.fn()}
          onUnavailable={vi.fn()}
        />,
      );

      await waitFor(() =>
        expect(api.render).toHaveBeenCalledWith(
          container.firstChild,
          expect.objectContaining({ sitekey: "site-key" }),
        ),
      );
    });
  });
});
