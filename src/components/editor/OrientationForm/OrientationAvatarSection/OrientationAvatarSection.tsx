import { useLingui } from "@lingui/react/macro";

import { AvatarPreview } from "@/components/editor/AvatarPreview/AvatarPreview";
import { AvatarStyleSelect } from "@/components/editor/AvatarStyleSelect/AvatarStyleSelect";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";

import { AVATAR_HEADING_CLASS_NAME } from "../OrientationForm.constants";
import { OrientationAvatarDrawing } from "./OrientationAvatarDrawing/OrientationAvatarDrawing";
import type { OrientationAvatarSectionProps } from "./OrientationAvatarSection.types";
import { OrientationIconChoice } from "./OrientationIconChoice/OrientationIconChoice";
import { OrientationPartyChoice } from "./OrientationPartyChoice/OrientationPartyChoice";
import { toLookChange } from "./utils/toLookChange";
import { toLookChoices } from "./utils/toLookChoices";
import { toShownLook } from "./utils/toShownLook";

// "Awatar" of the orientation form: how the orientation is drawn, as tiles -
// the figure, the silhouette, an icon of the app's set, a party logo of the
// asset library, and the image or emoji it came with, if any - then the
// orientation where takers will see it, then what the chosen tile is built
// from: the parts and the symbol of the figure, the icon picker, or the
// party picker. Switching tiles keeps what each was set to.
export const OrientationAvatarSection = ({
  idPrefix,
  name,
  color,
  look,
  usedSymbols = [],
  usedIcons = [],
  usedParties = [],
  partySearchId,
  isPartyMissing = false,
  className = "",
  onChange,
}: OrientationAvatarSectionProps) => {
  const { t, i18n } = useLingui();
  const discColor = toOrientationColor(color);
  // An icon is taken whether another orientation shows it as its icon or as
  // the badge of its figure.
  const usedAll = [...new Set([...usedSymbols, ...usedIcons])];

  return (
    <section
      aria-labelledby={`${idPrefix}-avatar`}
      className={`flex w-full min-w-0 flex-col gap-4 ${className}`}
    >
      <h3 id={`${idPrefix}-avatar`} className={AVATAR_HEADING_CLASS_NAME}>
        <GlossaryTerm entryId="avatar">{t`Awatar`}</GlossaryTerm>
      </h3>
      <AvatarStyleSelect
        labelledBy={`${idPrefix}-avatar`}
        choices={toLookChoices(look, name, discColor).map((choice) => ({
          ...choice,
          label: i18n._(choice.label),
        }))}
        value={look.look === "avatar" ? look.avatar.style : look.look}
        color={discColor}
        onChange={(choice) => {
          const change = toLookChange(choice, look.avatar);

          onChange("look", change.look);
          if (change.avatar) onChange("avatar", change.avatar);
        }}
      />
      <AvatarPreview
        look={toShownLook(look, name, discColor)}
        color={discColor}
        name={name.trim() || t`Nazwa orientacji`}
      />
      {look.look === "avatar" && (
        <OrientationAvatarDrawing
          name={name}
          avatar={look.avatar}
          color={discColor}
          usedSymbols={usedAll}
          onChange={(avatar) => onChange("avatar", avatar)}
        />
      )}
      {look.look === "icon" && (
        <OrientationIconChoice
          name={name}
          icon={look.icon}
          color={discColor}
          usedIcons={usedAll}
          onChange={(icon) => onChange("icon", icon)}
        />
      )}
      {look.look === "party" && (
        <OrientationPartyChoice
          name={name}
          party={look.party}
          usedParties={usedParties}
          searchId={partySearchId}
          isMissing={isPartyMissing}
          onChange={(party) => {
            onChange("party", party.url);
            // An orientation with no colour takes the party's.
            if (color === "" && party.background) {
              onChange("color", party.background);
            }
          }}
        />
      )}
    </section>
  );
};
