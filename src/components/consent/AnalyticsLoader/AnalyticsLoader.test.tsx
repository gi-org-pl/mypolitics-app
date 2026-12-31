import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { AnalyticsLoader } from "./AnalyticsLoader";
import { useAnalyticsLoader } from "./utils/useAnalyticsLoader";
import { useAnalyticsPageView } from "./utils/useAnalyticsPageView";
import { usePosthogLoader } from "./utils/usePosthogLoader";

vi.mock("./utils/useAnalyticsLoader", () => ({ useAnalyticsLoader: vi.fn() }));
vi.mock("./utils/useAnalyticsPageView", () => ({
  useAnalyticsPageView: vi.fn(),
}));
vi.mock("./utils/usePosthogLoader", () => ({ usePosthogLoader: vi.fn() }));

describe("<AnalyticsLoader />", () => {
  describe("given a container and a project", () => {
    it("follows the consent with them and draws nothing", () => {
      const { container } = render(
        <ConsentContext value={createConsentValue()}>
          <AnalyticsLoader gtmId="GTM-TEST1" posthogKey="phc_Test1" />
        </ConsentContext>,
      );

      expect(useAnalyticsLoader).toHaveBeenCalledWith("GTM-TEST1");
      expect(useAnalyticsPageView).toHaveBeenCalledWith("GTM-TEST1");
      expect(usePosthogLoader).toHaveBeenCalledWith("phc_Test1");
      expect(container).toBeEmptyDOMElement();
    });
  });
});
