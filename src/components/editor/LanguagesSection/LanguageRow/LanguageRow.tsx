import { Trans, useLingui } from "@lingui/react/macro";

import { RemoveButton } from "@/components/shared/RemoveButton/RemoveButton";
import { getLanguageName } from "@/utils/language/getLanguageName";
import { LanguageFlag } from "../LanguageFlag/LanguageFlag";
import type { LanguageRowProps } from "./LanguageRow.types";

// One language of the quiz: its flag and name, and at the end of the row the
// main-language mark of the default one or the remove button of every other.
export const LanguageRow = ({
  code,
  isDefault,
  onRemove,
}: LanguageRowProps) => {
  const { i18n } = useLingui();
  const name = getLanguageName(code, i18n.locale);

  return (
    <li
      className={`flex min-h-12 items-center gap-2.5 rounded-2xl border border-gi-light-gray-dark py-1.5 ps-4 ${isDefault ? "pe-4" : "pe-2"}`}
    >
      <LanguageFlag code={code} />
      <span className="min-w-0 text-base leading-5 font-bold wrap-break-word text-gi-primary">
        {name}
      </span>
      {isDefault ? (
        <span className="ms-auto text-sm leading-4.5 text-gi-primary/50">
          <Trans>główny</Trans>
        </span>
      ) : (
        <span className="ms-auto">
          <RemoveButton name={name} onRemove={onRemove} />
        </span>
      )}
    </li>
  );
};
