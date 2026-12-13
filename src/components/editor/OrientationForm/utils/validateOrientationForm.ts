import type { OrientationFormValues } from "@/types/editor";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

// What keeps the orientation form from being sent: a name of spaces only,
// a website that is not a whole https address, or the party look with no
// party chosen. An empty website is fine.
export const validateOrientationForm = ({
  name,
  website,
  look,
  party,
}: OrientationFormValues) => ({
  isNameMissing: name.trim() === "",
  isWebsiteInvalid: website.trim() !== "" && !isHttpsAddress(website.trim()),
  isPartyMissing: look === "party" && party.trim() === "",
});
