// Who the points of an answer count for.
export interface TossTarget {
  to: Element | null; // null = not on the screen, so nothing flies there
  color?: string;
}

export interface Toss {
  id: number; // a new one throws again
  from: Element;
  count: number; // how many points each of the targets gets
  targets: TossTarget[];
}

export interface PointThrowProps {
  toss: Toss | null;
}
