// One pill of the illustration.
export interface TraitsIllustrationPillShape {
  id: string;
  color: string;
  width: string; // the width class of the line that stands for the name
  isEarned: boolean;
}

export interface TraitsIllustrationPillProps {
  pill: TraitsIllustrationPillShape;
  isEarned: boolean; // lit at this step
}
