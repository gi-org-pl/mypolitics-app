import { toLibraryAssetId } from "@/utils/asset-library/toLibraryAssetId";

import { PartyTile } from "../PartyTile/PartyTile";
import type { PartyTilesProps } from "./PartyTiles.types";

// A row of party tiles that wraps, 8 px apart. The chosen one is found by
// the id in its address, so an older file of the same logo is chosen too.
export const PartyTiles = ({
  parties,
  value,
  usedParties,
  onChoose,
}: PartyTilesProps) => {
  const chosenId = toLibraryAssetId(value);

  return (
    <div className="flex flex-wrap gap-2">
      {parties.map((party) => (
        <PartyTile
          key={party.id}
          party={party}
          isChosen={party.id === chosenId}
          isUsed={usedParties.includes(party.id)}
          onChoose={onChoose}
        />
      ))}
    </div>
  );
};
