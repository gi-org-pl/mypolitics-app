import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { getHolidaySides } from "@/utils/how-it-works/getHolidaySides";
import { useStagedChoice } from "@/utils/how-it-works/useStagedChoice";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import type { PercentSceneProps } from "./PercentScene.types";
import { SideShare } from "./SideShare/SideShare";

// From points to percents: the rows of places, as long as there are points
// to get, are stretched to one length.
export const PercentScene = ({ result, isOwn }: PercentSceneProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const { ref, value, pick } = useStagedChoice("points", "percent");
  const sides = getHolidaySides(result);
  const longest = Math.max(...sides.map(({ maximum }) => maximum));

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Z punktów wyliczamy procenty</Trans>}
      sentence={
        <Trans>
          Procent mówi, ile punktów orientacja zebrała z tych, które mogła
          zebrać maksymalnie.
        </Trans>
      }
      control={
        <div className="w-full lg:max-w-sm">
          <SegmentedChoice
            labelledBy={headingId}
            options={[
              { id: "points", label: t`Punkty` },
              { id: "percent", label: t`Procenty` },
            ]}
            value={value}
            onChange={(id) => pick(id === "points" ? "points" : "percent")}
          />
        </div>
      }
    >
      <SceneStage ref={ref} isOwn={isOwn}>
        <ul className="flex flex-col gap-5">
          {sides.map((entry) => (
            <SideShare
              key={entry.orientation.id}
              entry={entry}
              longest={longest}
              isPercent={value === "percent"}
            />
          ))}
        </ul>
      </SceneStage>
    </HowItWorksScene>
  );
};
