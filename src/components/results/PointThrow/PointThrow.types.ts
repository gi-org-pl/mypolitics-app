export interface Toss {
  id: number; // a new one throws again
  from: Element;
  to: Element;
  count: number;
  color?: string;
}

export interface PointThrowProps {
  toss: Toss | null;
}
