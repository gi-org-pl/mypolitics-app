import type { OrientationFormValues } from "@/types/editor";
import { toPublicHttpsAddress } from "@/utils/url/toPublicHttpsAddress";

// What keeps the orientation form from being sent: a name of spaces only,
// a website that is not a public https address, or the party look with no
// party chosen. An empty website is fine.
export const validateOrientationForm = ({
  name,
  website,
  look,
  party,
}: OrientationFormValues) => ({
  isNameMissing: name.trim() === "",
  isWebsiteInvalid:
    website.trim() !== "" && toPublicHttpsAddress(website) === undefined,
  isPartyMissing: look === "party" && party.trim() === "",
});
