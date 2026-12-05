import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { AnalyticsLoader } from "./AnalyticsLoader";
import { useAnalyticsLoader } from "./utils/useAnalyticsLoader";
import { useAnalyticsPageView } from "./utils/useAnalyticsPageView";

vi.mock("./utils/useAnalyticsLoader", () => ({ useAnalyticsLoader: vi.fn() }));
vi.mock("./utils/useAnalyticsPageView", () => ({
  useAnalyticsPageView: vi.fn(),
}));

describe("<AnalyticsLoader />", () => {
  describe("given a container", () => {
    it("follows the consent with it and draws nothing", () => {
      const { container } = render(
        <ConsentContext value={createConsentValue()}>
          <AnalyticsLoader gtmId="GTM-TEST1" />
        </ConsentContext>,
      );

      expect(useAnalyticsLoader).toHaveBeenCalledWith("GTM-TEST1");
      expect(useAnalyticsPageView).toHaveBeenCalledWith("GTM-TEST1");
      expect(container).toBeEmptyDOMElement();
    });
  });
});
