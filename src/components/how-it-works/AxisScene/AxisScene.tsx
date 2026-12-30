import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import { getHolidayAxes } from "@/utils/how-it-works/getHolidayAxes";
import { useStagedChoice } from "@/utils/how-it-works/useStagedChoice";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import type { AxisSceneProps } from "./AxisScene.types";

// From two percents to one axis, on the axes of a real result.
export const AxisScene = ({ result, isOwn }: AxisSceneProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const { ref, value, pick } = useStagedChoice("separate", "proportional");

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Dwie orientacje tworzą oś</Trans>}
      sentence={
        <Trans>
          Obie orientacje dzielą się jednym paskiem i razem mają 100%.
        </Trans>
      }
      control={
        <div className="w-full lg:max-w-sm">
          <SegmentedChoice
            labelledBy={headingId}
            options={[
              { id: "separate", label: t`Osobno` },
              { id: "proportional", label: t`Na osi` },
            ]}
            value={value}
            onChange={(id) =>
              pick(id === "separate" ? "separate" : "proportional")
            }
          />
        </div>
      }
    >
      <SceneStage ref={ref} isOwn={isOwn}>
        <div className="flex flex-col gap-8">
          {getHolidayAxes(result).map(({ id, start, end }) => (
            <UniversalAxis
              key={id}
              start={start}
              end={end}
              scale={value}
              marker={false}
              showLabels
              hasDetails={false}
            />
          ))}
        </div>
      </SceneStage>
    </HowItWorksScene>
  );
};
