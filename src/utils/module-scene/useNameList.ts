import { useLingui } from "@lingui/react/macro";

// Names as a list inside a sentence of a scene, each in quotation marks and
// joined the way the language does it.
export const useNameList = (): ((names: readonly string[]) => string) => {
  const { t, i18n } = useLingui();

  return (names) =>
    new Intl.ListFormat(i18n.locale, { type: "conjunction" }).format(
      names.map((name) => t`„${name}”`),
    );
};
