import { RadioGroupItem } from "@gi-org-pl/athena";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";

import {
  CHOSEN_THUMBNAIL_CLASS_NAME,
  OTHER_THUMBNAIL_CLASS_NAME,
  THUMBNAIL_CLASS_NAME,
} from "../../AvatarParts.constants";
import type { PartThumbnailProps } from "./PartThumbnail.types";

// One option of a part: the avatar drawn with it, in a ring. The thumbnail
// is the label of its radio, which is hidden and named by the option.
export const PartThumbnail = ({
  part,
  name,
  avatar,
  color,
  isChosen,
}: PartThumbnailProps) => (
  <label
    title={name}
    className={`${THUMBNAIL_CLASS_NAME} ${isChosen ? CHOSEN_THUMBNAIL_CLASS_NAME : OTHER_THUMBNAIL_CLASS_NAME}`}
  >
    <RadioGroupItem value={part} aria-label={name} className="sr-only" />
    <AvatarRenderer config={avatar} color={color} size={48} />
  </label>
);
