import type { ListedOrientation } from "@/types/orientation";

export interface PoolPillProps {
  orientation: ListedOrientation;
  isTrace: boolean; // its pill is being dragged: what stays in the pool
  onOpen?: () => void; // a click, or Enter, opens the orientation; Space still drags
}
