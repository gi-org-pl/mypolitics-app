import type { AvatarPartDrawing, AvatarSymbolOutfit } from "@/types/avatar";

// The outfit and the features of the figure of style 01, by slot and id, in
// the 32 x 32 box of the avatar, with their colours as paint tokens (see
// fillAvatarPaints). A colour a part needs but the avatar does not set comes
// from the part's `defaults`. Generated from the avatar system's part
// library.
export const AVATAR_OUTFIT_DRAWINGS: Readonly<
  Record<string, Readonly<Record<string, AvatarPartDrawing>>>
> = {
  mouth: {
    neutral: {
      layers: [
        {
          markup:
            '<rect x="14.6" y="15.7" width="2.8" height="1" rx="0.5" fill="#8E4A42"/>',
        },
      ],
    },
    smile: {
      layers: [
        {
          markup:
            '<path d="M14.4 15.5C15.4 16.2 16.6 16.2 17.6 15.5C17.4 16.5 16.8 16.9 16 16.9C15.2 16.9 14.6 16.5 14.4 15.5Z" fill="#8E4A42"/>',
        },
      ],
    },
    lips: {
      layers: [
        {
          markup:
            '<path d="M14.3 15.9C14.9 15.2 15.6 15.4 16 15.6C16.4 15.4 17.1 15.2 17.7 15.9C17.1 16.9 14.9 16.9 14.3 15.9Z" fill="#C23B45"/>',
        },
      ],
    },
  },
  glasses: {
    rect: {
      layers: [
        {
          markup:
            '<rect x="12.2" y="10.5" width="3.7" height="2.9" rx="0.7" fill="none" stroke="#3B3330" stroke-width="0.8"/><rect x="16.1" y="10.5" width="3.7" height="2.9" rx="0.7" fill="none" stroke="#3B3330" stroke-width="0.8"/><path d="M15.9 11.4H16.1" fill="none" stroke="#3B3330" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/>',
        },
      ],
    },
    round: {
      layers: [
        {
          markup:
            '<circle cx="14.05" cy="11.95" r="1.95" fill="none" stroke="#3B3330" stroke-width="0.8"/><circle cx="17.95" cy="11.95" r="1.95" fill="none" stroke="#3B3330" stroke-width="0.8"/>',
        },
      ],
    },
  },
  earrings: {
    stud: {
      layers: [
        {
          markup:
            '<circle cx="11.1" cy="14.6" r="1" fill="{earrings}"/><circle cx="20.9" cy="14.6" r="1" fill="{earrings}"/>',
        },
      ],
      defaults: { earrings: "gold" },
    },
    drop: {
      layers: [
        {
          markup:
            '<circle cx="11" cy="14.4" r="0.7" fill="#E9A825"/><ellipse cx="11" cy="16" rx="1" ry="1.3" fill="{earrings}"/><circle cx="21" cy="14.4" r="0.7" fill="#E9A825"/><ellipse cx="21" cy="16" rx="1" ry="1.3" fill="{earrings}"/>',
        },
      ],
      defaults: { earrings: "gold" },
    },
  },
  top: {
    tee: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><ellipse cx="16" cy="20.6" rx="2.6" ry="1.5" fill="{skinShade}"/>',
        },
      ],
    },
    vtee: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M13.6 20.4H18.4L16 24.6Z" fill="{skinShade}"/>',
        },
        {
          markup:
            '<path d="M13.4 20.6L16 24.8L18.6 20.6" fill="none" stroke="{trim}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
          when: "trim",
        },
      ],
    },
    shirt: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/>',
        },
      ],
      defaults: { collar: "dash" },
    },
    openShirt: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M13.6 20.4H18.4L16 23.4Z" fill="{skinShade}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/>',
        },
      ],
      defaults: { collar: "clothing" },
    },
    polo: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M13.6 20.4H18.4L16 23.2Z" fill="{skinShade}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/>',
        },
      ],
      defaults: { collar: "dash" },
    },
    sweater: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><ellipse cx="16" cy="20.8" rx="3.4" ry="2.2" fill="{clothing*0.88}"/><ellipse cx="16" cy="20.6" rx="2.6" ry="1.5" fill="{skinShade}"/><path d="M13.6 20.2L15.6 21.6L14.6 22.6ZM18.4 20.2L16.4 21.6L17.4 22.6Z" fill="#FFFFFF"/>',
        },
      ],
    },
    suit: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M12.4 20.6H19.6L16.8 32H15.2Z" fill="{clothingInner}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/><path d="M12.4 20.6L15.2 28.4L13 29L10.4 21.2ZM19.6 20.6L16.8 28.4L19 29L21.6 21.2Z" fill="{clothing*0.82}"/>',
        },
      ],
      defaults: { clothingInner: "white", collar: "white" },
    },
    blazer: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M12.4 20.6H19.6L16.8 32H15.2Z" fill="{clothingInner}"/>',
        },
        {
          markup:
            '<path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/>',
          when: "collar",
        },
        {
          markup: '<path d="M13.6 20.4H18.4L16 22.6Z" fill="{skinShade}"/>',
          unless: "collar",
        },
        {
          markup:
            '<path d="M12.4 20.6L15.2 28.4L13 29L10.4 21.2ZM19.6 20.6L16.8 28.4L19 29L21.6 21.2Z" fill="{clothing*0.82}"/>',
        },
      ],
      defaults: { clothingInner: "white" },
    },
    scoop: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M12.2 20.6C12.8 24 19.2 24 19.8 20.6Z" fill="{skinShade}"/>',
        },
        {
          markup:
            '<path d="M11.6 20.8C12.4 24.6 19.6 24.6 20.4 20.8" fill="none" stroke="{trim}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
          when: "trim",
        },
      ],
    },
    folk: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M10.2 20.8C11 25.4 13.4 26.6 16 26.6C18.6 26.6 21 25.4 21.8 20.8H19.4C18.8 23 17.6 23.8 16 23.8C14.4 23.8 13.2 23 12.6 20.8Z" fill="#FFFFFF"/><circle cx="11.2" cy="24.4" r="1.3" fill="#FFFFFF"/><circle cx="13.4" cy="26.2" r="1.3" fill="#FFFFFF"/><circle cx="16" cy="26.9" r="1.3" fill="#FFFFFF"/><circle cx="18.6" cy="26.2" r="1.3" fill="#FFFFFF"/><circle cx="20.8" cy="24.4" r="1.3" fill="#FFFFFF"/><path d="M12.2 20.6C12.8 24 19.2 24 19.8 20.6Z" fill="{skinShade}"/>',
        },
      ],
    },
    gingham: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="#FFFFFF"/><g clip-path="url(#body)"><rect x="1" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="7" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="13" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="19" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="25" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="31" y="19" width="3" height="14" fill="#E43235" opacity="0.6"/><rect x="0" y="23" width="32" height="3" fill="#E43235" opacity="0.6"/><rect x="0" y="29" width="32" height="3" fill="#E43235" opacity="0.6"/></g><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="#FFFFFF"/>',
        },
      ],
      clipsBody: true,
    },
    uniform: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M13.6 20.4H18.4L16 23.2Z" fill="{skinShade}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{collar}"/><rect x="3.4" y="22.4" width="6" height="2" rx="1" fill="{collar}"/><rect x="22.6" y="22.4" width="6" height="2" rx="1" fill="{collar}"/><rect x="8.6" y="26.4" width="4.6" height="2" rx="0.6" fill="{collar}"/>',
        },
      ],
      defaults: { collar: "clothing*0.82" },
    },
    overshirt: {
      layers: [
        {
          markup:
            '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z" fill="{clothing}"/><path d="M12.6 20.6H19.4L17.4 32H14.6Z" fill="{clothingInner}"/><ellipse cx="16" cy="20.6" rx="2.6" ry="1.5" fill="{skinShade}"/><path d="M13.4 19.9L16 22.6L14.6 24.6L12.4 21.2ZM18.6 19.9L16 22.6L17.4 24.6L19.6 21.2Z" fill="{clothing*0.85}"/>',
        },
      ],
      defaults: { clothingInner: "white" },
    },
  },
  neck: {
    tie: {
      layers: [
        {
          markup:
            '<path d="M15 21.6H17L16.8 23.2L18.2 30.6L16 32.6L13.8 30.6L15.2 23.2Z" fill="{neck}"/>',
        },
      ],
      defaults: { neck: "black" },
    },
    stripedTie: {
      layers: [
        {
          markup:
            '<path d="M15 21.6H17L16.8 23.2L18.2 30.6L16 32.6L13.8 30.6L15.2 23.2Z" fill="#E43235"/><path d="M14.9 24.2H17.1L17.5 26.2H14.5Z" fill="#FFFFFF"/><path d="M14.3 28.2H17.7L18.1 30.2L17.9 30.4H14.1L13.9 30.2Z" fill="#FFFFFF"/>',
        },
      ],
    },
    darkTie: {
      layers: [
        {
          markup:
            '<path d="M15 21.6H17L16.8 23.2L18.2 30.6L16 32.6L13.8 30.6L15.2 23.2Z" fill="{neck}"/><path d="M14.9 25H17.1L17.3 26H14.7Z" fill="{neck*1.6}"/><path d="M14.5 28H17.5L17.7 29H14.3Z" fill="{neck*1.6}"/>',
        },
      ],
      defaults: { neck: "black" },
    },
    bowtie: {
      layers: [
        {
          markup:
            '<path d="M16 23L10 19.6V26.4ZM16 23L22 19.6V26.4Z" fill="{neck}"/><rect x="14.6" y="21.4" width="2.8" height="3.2" rx="0.8" fill="{neck*0.75}"/>',
        },
      ],
      defaults: { neck: "black" },
    },
  },
  chest: {
    bigCross: {
      layers: [
        {
          markup:
            '<rect x="14.8" y="23" width="2.4" height="8.6" rx="0.4" fill="#E9A825"/><rect x="12.8" y="25" width="6.4" height="2.4" rx="0.4" fill="#E9A825"/>',
        },
      ],
    },
    pendantCross: {
      layers: [
        {
          markup:
            '<path d="M12.4 20.8C13.2 23.4 14.6 24.4 16 24.5C17.4 24.4 18.8 23.4 19.6 20.8" fill="none" stroke="#E9A825" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="15" y="24.2" width="2" height="6.4" rx="0.3" fill="#E9A825"/><rect x="13.4" y="25.6" width="5.2" height="2" rx="0.3" fill="#E9A825"/>',
        },
      ],
    },
  },
};

// The path of the body, which a top drawn with `clipsBody` is clipped to.
export const AVATAR_BODY_PATH =
  "M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z";

// A symbol that is also clothing is worn by the figure of style 01, as well
// as shown in the badge, by the icon it is (`toAvatarSymbolIcon`): the cross
// on the chest, the bow tie and the man in a tie (a striped tie) at the neck
// (in place of the chosen neckwear).
export const AVATAR_SYMBOL_OUTFITS: Readonly<
  Record<string, Readonly<Record<string, AvatarSymbolOutfit>>>
> = {
  "fa-cross": { m: { chest: "bigCross" }, f: { chest: "pendantCross" } },
  "mp-bow-tie": {
    m: { neck: { part: "bowtie", color: "black" } },
    f: { neck: { part: "bowtie", color: "athRed" } },
  },
  "fa-user-tie": {
    m: { neck: { part: "stripedTie" } },
    f: { neck: { part: "stripedTie" } },
  },
};
