import { Trans, useLingui } from "@lingui/react/macro";

import resetIcon from "@/assets/icons/reset.svg";
import { SlideToConfirm } from "@/components/shared/SlideConfirmModal/SlideToConfirm/SlideToConfirm";

import type { ResetOptionProps } from "./ResetOption.types";

// Starting the quiz over, a block of its own under the options: the one step
// of the dialog that cannot be taken back. The slide track is the only
// confirmation - there is no dialog after it.
export const ResetOption = ({ isDisabled, onReset }: ResetOptionProps) => {
  const { t } = useLingui();

  return (
    <section className="flex w-full flex-col gap-2 rounded-3xl bg-gi-ash p-4 pt-2 text-gi-dark-gray">
      <h3 className="py-2.5 text-base leading-6 font-bold">
        <Trans>Zacznij od nowa</Trans>
      </h3>
      <SlideToConfirm
        label={t`Przesuń, aby zacząć od nowa`}
        icon={resetIcon}
        isDisabled={isDisabled}
        onConfirm={onReset}
      />
    </section>
  );
};
