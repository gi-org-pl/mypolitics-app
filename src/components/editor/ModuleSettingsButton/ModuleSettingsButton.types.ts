export interface ModuleSettingsButtonProps {
  name: string; // of the module, for the button's name
  isSelected: boolean; // the module's settings are open
  isOnTint?: boolean; // drawn on a grey surface (the header), so white rather than grey
  onClick: () => void;
}
