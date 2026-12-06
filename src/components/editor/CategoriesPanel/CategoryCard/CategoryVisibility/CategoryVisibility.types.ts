export interface CategoryVisibilityProps {
  name: string; // of the category, for the button's name
  isHidden: boolean;
  onChange: (isHidden: boolean) => void;
}
