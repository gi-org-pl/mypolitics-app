import type { IconTilesProps } from "../IconTiles/IconTiles.types";

export interface IconResultsProps extends IconTilesProps {
  search: string; // what is searched for, quoted when nothing matches it
}
