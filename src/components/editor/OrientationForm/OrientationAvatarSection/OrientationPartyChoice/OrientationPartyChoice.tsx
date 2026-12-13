import { useLingui } from "@lingui/react/macro";

import { PartyPicker } from "@/components/editor/PartyPicker/PartyPicker";
import { useLibraryAssets } from "@/utils/asset-library/useLibraryAssets";

import { AVATAR_HEADING_CLASS_NAME } from "../../OrientationForm.constants";
import type { OrientationPartyChoiceProps } from "./OrientationPartyChoice.types";

// The heading of the party look with the number of parties of the asset
// library, then the party picker, which reads them. A form sent with no
// party chosen says so under the search.
export const OrientationPartyChoice = ({
  name,
  party,
  usedParties,
  searchId,
  isMissing = false,
  onChange,
}: OrientationPartyChoiceProps) => {
  const { t } = useLingui();
  const { retry, ...parties } = useLibraryAssets("party");

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h3 className={AVATAR_HEADING_CLASS_NAME}>{t`Partia`}</h3>
        {parties.status === "ready" && (
          <span className="text-sm leading-4.5 text-gi-primary/50">
            {parties.assets.length}
          </span>
        )}
      </div>
      <PartyPicker
        name={name}
        parties={parties}
        value={party}
        usedParties={usedParties}
        searchId={searchId}
        errorText={isMissing ? t`Wybierz partię.` : undefined}
        onChange={onChange}
        onRetry={retry}
      />
    </>
  );
};
