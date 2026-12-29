import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";

export const renderHookWithI18n = <Result, Props>(
  hook: (props: Props) => Result,
  initialProps?: Props,
) =>
  renderHook(hook, {
    initialProps,
    wrapper: ({ children }) => (
      <I18nProvider i18n={i18n}>{children}</I18nProvider>
    ),
  });
