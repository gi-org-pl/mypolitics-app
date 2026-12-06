import type { OrientationFormValues } from "@/types/editor";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

// What keeps the orientation form from being sent: a name of spaces only,
// or a website that is not a whole https address. An empty website is fine.
export const validateOrientationForm = ({
  name,
  website,
}: OrientationFormValues) => ({
  isNameMissing: name.trim() === "",
  isWebsiteInvalid: website.trim() !== "" && !isHttpsAddress(website.trim()),
});
