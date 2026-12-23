import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { vi } from "vitest";

// Renders a dialog the way a parent with an inline close callback does:
// `rerender` renders it again as it was, with a new function.
export const renderWithInlineClose = (
  ui: (close: () => void) => ReactElement,
) => {
  const onClose = vi.fn();
  const wrapped = () => (
    <I18nProvider i18n={i18n}>{ui(() => onClose())}</I18nProvider>
  );
  const view = render(wrapped());

  return { onClose, rerender: () => view.rerender(wrapped()) };
};
