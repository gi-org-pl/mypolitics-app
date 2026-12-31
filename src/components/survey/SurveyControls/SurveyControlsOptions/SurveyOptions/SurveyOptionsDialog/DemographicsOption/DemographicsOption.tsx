import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { SurveyDemographicsFields } from "@/components/survey/SurveyDemographicsFields/SurveyDemographicsFields";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { useFocusOnChange } from "@/utils/dom/useFocusOnChange";
import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";
import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { useRememberedDemographics } from "@/utils/survey/remembered-demographics/useRememberedDemographics";

// The demographics this browser remembers, to change or to remove. Removed,
// they give way to a note that says what comes next; it takes the focus of
// the button that is gone.
export const DemographicsOption = () => {
  const options = useDemographicsOptions();
  const remembered = useRememberedDemographics();
  const noteRef = useFocusOnChange<HTMLParagraphElement>(!remembered);

  const removeData = () => {
    forgetDemographics();
    sendPosthogEvent("quiz_setting_changed", {
      setting: "saved-data",
      value: "off",
    });
  };

  return (
    <section className="flex w-full flex-col gap-2 rounded-3xl bg-gi-ash p-4 pt-2 text-gi-dark-gray">
      <h3 className="py-2.5 text-base leading-6 font-bold">
        <Trans>Twoje dane w tej przeglądarce</Trans>
      </h3>
      {remembered ? (
        <>
          <SurveyDemographicsFields
            options={options}
            values={remembered}
            onChange={rememberDemographics}
          />
          <Button
            type="outlined"
            variant="primary"
            onClick={removeData}
            className={`${TALL_OUTLINED_BUTTON_CLASS_NAME} w-full`}
          >
            <Trans>Usuń dane</Trans>
          </Button>
        </>
      ) : (
        <p
          ref={noteRef}
          tabIndex={-1}
          className="text-sm leading-5 outline-none"
        >
          <Trans>Dane usunięte. Zapytamy o nie na końcu quizu.</Trans>
        </p>
      )}
    </section>
  );
};
