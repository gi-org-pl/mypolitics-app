import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { AccountRow } from "@/components/account/AccountRow/AccountRow";
import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import type { AccountLanguage } from "@/types/auth";

import { ACCOUNT_LANGUAGE_OPTIONS } from "./AccountLanguageRow.constants";
import type { AccountLanguageRowProps } from "./AccountLanguageRow.types";
import { LanguageCode } from "./LanguageCode/LanguageCode";
import { useLanguageChoice } from "./utils/useLanguageChoice";

// "Język wiadomości": the language the API writes its e-mails to the person
// in, chosen with the segmented choice of the app and saved at once. The
// tile shows the flag of the chosen language.
export const AccountLanguageRow = ({ language }: AccountLanguageRowProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const choice = useLanguageChoice(language);
  const chosen =
    ACCOUNT_LANGUAGE_OPTIONS.find((option) => option.id === choice.value) ??
    ACCOUNT_LANGUAGE_OPTIONS[0];

  return (
    <AccountRow
      icon={
        <img
          src={chosen.flag}
          alt=""
          className="h-4 w-6 rounded-[2px] border border-gi-dark-ash"
        />
      }
      label={t`Język wiadomości`}
      labelId={labelId}
      action={
        <div className="w-36 shrink-0">
          <SegmentedChoice
            labelledBy={labelId}
            options={ACCOUNT_LANGUAGE_OPTIONS.map((option) => ({
              id: option.id,
              label: <LanguageCode code={option.code} name={t(option.name)} />,
            }))}
            value={choice.value}
            isDisabled={choice.isSaving}
            onChange={(id) => void choice.choose(id as AccountLanguage)}
          />
        </div>
      }
    >
      {choice.error && (
        <p role="alert" className="text-sm leading-5 text-gi-red">
          {choice.error}
        </p>
      )}
    </AccountRow>
  );
};
