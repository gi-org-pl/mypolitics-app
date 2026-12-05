import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router";

import type { ConsentValue } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";

// Renders a component of cookie consent with the given consent, messages
// and a router at the given address.
export const renderWithConsent = (
  ui: ReactElement,
  value: ConsentValue,
  path = "/",
) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[path]}>
        <ConsentContext value={value}>{ui}</ConsentContext>
      </MemoryRouter>
    </I18nProvider>,
  );
