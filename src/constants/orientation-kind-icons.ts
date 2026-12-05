import kindBuildingIcon from "@/assets/icons/kind-building.svg";
import kindBulbIcon from "@/assets/icons/kind-bulb.svg";
import kindDotsIcon from "@/assets/icons/kind-dots.svg";
import kindHeartIcon from "@/assets/icons/kind-heart.svg";
import kindMapPinIcon from "@/assets/icons/kind-map-pin.svg";
import kindPersonIcon from "@/assets/icons/kind-person.svg";
import kindPoleIcon from "@/assets/icons/kind-pole.svg";
import kindSparkleIcon from "@/assets/icons/kind-sparkle.svg";
import kindStarIcon from "@/assets/icons/kind-star.svg";

// The icons the orientation kind table names, by name. A kind names its icon
// in its row (ORIENTATION_KINDS); a new icon is one more entry here.
export const ORIENTATION_KIND_ICONS: Record<string, string> = {
  building: kindBuildingIcon,
  bulb: kindBulbIcon,
  person: kindPersonIcon,
  heart: kindHeartIcon,
  sparkle: kindSparkleIcon,
  star: kindStarIcon,
  "map-pin": kindMapPinIcon,
  pole: kindPoleIcon,
  dots: kindDotsIcon,
};

// The icon of a kind whose icon is not in the set.
export const FALLBACK_ORIENTATION_KIND_ICON = "dots";
