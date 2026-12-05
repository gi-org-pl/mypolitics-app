import {
  ActionList,
  Button,
  ButtonSelect,
  Input,
  Select,
} from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { RANDOM_FILL_SOURCE } from "@/constants/debug";

import type { SurveyDebugFillProps } from "./SurveyDebugFill.types";
import { getOrientationOptions } from "./utils/getOrientationOptions";
import { useFillForm } from "./utils/useFillForm";

// Auto-fill: answers for the taker, at random or as an orientation of the quiz
// would answer, for the questions still open or for all of them. Filling to
// the end moves the questionnaire on to its next phase, so the quiz is
// finished - and handed in - the normal way. A jump answers the questions
// before the one asked for and opens it.
export const SurveyDebugFill = ({ survey, onFill }: SurveyDebugFillProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const form = useFillForm(survey.questions.length, onFill);
  const options = [
    { id: RANDOM_FILL_SOURCE, label: t`Losowe odpowiedzi` },
    ...getOrientationOptions(survey, i18n.locale),
  ];
  const selected = options.find(({ id }) => id === form.source);

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Auto-uzupełnianie</Trans>
      </h3>
      <Select
        aria-label={t`Odpowiadaj jako`}
        value={selected?.label}
        size="small"
        className="w-full"
      >
        <ActionList
          className="max-h-72 overflow-y-auto"
          items={options.map(({ id, label }) => ({
            label,
            isSelected: id === form.source,
            onClick: () => form.setSource(id),
          }))}
        />
      </Select>
      <ButtonSelect
        aria-label={t`Zakres`}
        isFullWidth
        selectedOptionId={form.scope}
        onSelectedOptionIdChange={form.setScope}
        options={[
          { id: "remaining", text: t`Pozostałe` },
          { id: "all", text: t`Wszystkie` },
        ]}
      />
      <Button type="primary" variant="primary" onClick={form.fillToEnd}>
        <Trans>Wypełnij do końca</Trans>
      </Button>
      <p className="text-gi-gray text-xs">
        <Trans>
          Ukończony quiz zapisuje się jak każdy inny wynik i liczy się w
          statystykach.
        </Trans>
      </p>
      <div className="flex items-end gap-2">
        <Input
          type="number"
          inputMode="numeric"
          min={1}
          max={survey.questions.length}
          label={t`Przejdź do pytania`}
          value={form.questionNumber}
          onChange={form.setQuestionNumber}
          className="min-w-0 flex-1"
        />
        <Button
          type="outlined"
          variant="primary"
          disabled={!form.isQuestionNumberValid}
          onClick={form.jumpToQuestion}
        >
          <Trans>Przejdź</Trans>
        </Button>
      </div>
    </section>
  );
};
