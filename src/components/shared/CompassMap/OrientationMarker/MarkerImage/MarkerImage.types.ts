import type { Orientation } from "@/types/orientation";

export interface MarkerImageProps {
  orientation?: Pick<Orientation, "type" | "imageUrl" | "color" | "avatar">;
}
