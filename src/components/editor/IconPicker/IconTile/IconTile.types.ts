export interface IconTileProps {
  icon: string; // the id of an icon of the set
  label: string; // the icon's name, as the tile is read out
  color?: string; // the orientation colour: the disc the icon is drawn on
  isChosen: boolean;
  isUsed: boolean; // another orientation has it: the tile is faded and says so
  onChoose: (icon: string) => void;
}
