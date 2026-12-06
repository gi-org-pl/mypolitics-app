import type { AvatarPartDrawing } from "@/types/avatar";

// The head of the figure, drawn by styles 01 and 04: the shapes of the parts
// by slot and id, in the 32 x 32 box of the avatar, with their colours as
// paint tokens (see fillAvatarPaints). Generated from the avatar system's
// part library.
export const AVATAR_HEAD_DRAWINGS: Readonly<
  Record<string, Readonly<Record<string, AvatarPartDrawing>>>
> = {
  face: {
    oval: {
      layers: [
        {
          markup:
            '<path d="M11.4 11.2C11.4 7.4 13.4 5.6 16 5.6C18.6 5.6 20.6 7.4 20.6 11.2C20.6 15.4 18.6 18.4 16 18.4C13.4 18.4 11.4 15.4 11.4 11.2Z" fill="{skin}"/>',
        },
      ],
    },
    square: {
      layers: [
        {
          markup:
            '<path d="M11.3 11C11.3 7.3 13.3 5.6 16 5.6C18.7 5.6 20.7 7.3 20.7 11V13.9C20.7 16.6 18.8 18.4 16 18.4C13.2 18.4 11.3 16.6 11.3 13.9Z" fill="{skin}"/>',
        },
      ],
    },
    round: {
      layers: [
        {
          markup:
            '<path d="M11.1 11.6C11.1 7.7 13.2 5.6 16 5.6C18.8 5.6 20.9 7.7 20.9 11.6C20.9 15.6 18.8 18 16 18C13.2 18 11.1 15.6 11.1 11.6Z" fill="{skin}"/>',
        },
      ],
    },
    long: {
      layers: [
        {
          markup:
            '<path d="M11.6 11C11.6 7.2 13.5 5.4 16 5.4C18.5 5.4 20.4 7.2 20.4 11C20.4 15.8 18.5 18.8 16 18.8C13.5 18.8 11.6 15.8 11.6 11Z" fill="{skin}"/>',
        },
      ],
    },
  },
  hair: {
    crop: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.6 7.2 12.8 4.6 16 4.6C19.2 4.6 21.4 7.2 21 12.4H20.5C20.4 10.2 19.9 8.9 19.1 8.2C17 8.8 14.8 8.8 12.9 8.2C12.1 8.9 11.6 10.2 11.5 12.4Z" fill="{hair}"/>',
        },
      ],
    },
    sidePart: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.4 7 12.8 4.2 16.2 4.2C19.6 4.2 21.6 7 21 12.4H20.5C20.4 10.2 20 8.6 19.2 7.6C16.8 7.9 14.4 7.4 13 6.6C12.2 7.9 11.7 9.8 11.5 12.4Z" fill="{hair}"/>',
        },
      ],
    },
    quiff: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.6 8 12 5.6 13.6 4.6C14.8 2.8 18.2 2.6 19.8 4.2C21.4 5.6 21.5 8.6 21 12.4H20.5C20.4 10.2 19.9 8.9 19.1 8.2C17 8.8 14.8 8.8 12.9 8.2C12.1 8.9 11.6 10.2 11.5 12.4Z" fill="{hair}"/>',
        },
      ],
    },
    buzz: {
      layers: [
        {
          markup:
            '<path d="M11.3 10.8C11.2 7.2 13.2 5 16 5C18.8 5 20.8 7.2 20.7 10.8C19.8 8.9 18.2 8 16 8C13.8 8 12.2 8.9 11.3 10.8Z" fill="{hair}"/>',
        },
      ],
    },
    slick: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.5 7.6 12.6 4.4 16 4.4C19.4 4.4 21.5 7.6 21 12.4H20.5C20.3 9.8 19.6 8.2 18.6 7.4C16.8 6.6 14.6 6.8 13 7.6C12.2 8.6 11.7 10.2 11.5 12.4Z" fill="{hair}"/>',
        },
      ],
    },
    receding: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.7 9.4 11.2 7.6 12.2 6.8L12.8 9.6C12.2 10.4 11.8 11.2 11.6 12.4ZM21 12.4C21.3 9.4 20.8 7.6 19.8 6.8L19.2 9.6C19.8 10.4 20.2 11.2 20.4 12.4ZM12.4 6.9C13.4 5.1 18.6 5.1 19.6 6.9C18 6.3 14 6.3 12.4 6.9Z" fill="{hair}"/>',
        },
      ],
    },
    wavy: {
      layers: [
        {
          markup:
            '<path d="M11 12.4C10.6 8.2 11.4 6 12.8 5.2C13.2 3.8 14.8 3.4 15.8 4C16.8 3.2 18.6 3.4 19.2 4.6C20.8 5.2 21.4 8 21 12.4H20.5C20.4 10.2 19.9 8.9 19.1 8.2C17 8.8 14.8 8.8 12.9 8.2C12.1 8.9 11.6 10.2 11.5 12.4Z" fill="{hair}"/>',
        },
      ],
    },
  },
  hairFront: {
    swept: {
      layers: [
        {
          markup:
            '<path d="M11.2 12C11.2 7.2 13.4 5 16.2 5C19.2 5 21 7.4 20.9 12C19.6 10 17.4 8.4 14.6 8C13.4 9.2 12.2 10.6 11.2 12Z" fill="{hair}"/>',
        },
      ],
    },
    fringe: {
      layers: [
        {
          markup:
            '<path d="M11.2 10.8C11.2 6.8 13.4 5 16 5C18.6 5 20.8 6.8 20.8 10.8C19 9.9 13 9.9 11.2 10.8Z" fill="{hair}"/>',
        },
      ],
    },
    part: {
      layers: [
        {
          markup:
            '<path d="M11.2 12.2C11.3 7.4 13.4 5.1 15.6 5C15.9 6.6 15.4 8 14.4 9.1C13.4 10.2 12.3 11.2 11.2 12.2ZM16.6 5C19 5.2 20.8 7.4 20.8 12.2C20 11.2 19 10.2 18 9.2C17.1 8.2 16.5 6.6 16.6 5Z" fill="{hair}"/>',
        },
      ],
    },
    cap: {
      layers: [
        {
          markup:
            '<path d="M11 12C10.6 7 12.8 4.4 16 4.4C19.2 4.4 21.4 7 21 12H20.5C20.3 9.6 19 8 16 7.8C13 8 11.7 9.6 11.5 12Z" fill="{hair}"/>',
        },
      ],
    },
    pixie: {
      layers: [
        {
          markup:
            '<path d="M11 12.6C10.6 7.2 12.8 4.6 16 4.6C19.4 4.6 21.4 7.4 21 12.2H20.5C20.3 10.2 19.6 9 18.6 8.4C16.6 9.4 14 9.8 12 9.6C11.7 10.4 11.6 11.2 11.5 12.6Z" fill="{hair}"/>',
        },
      ],
    },
  },
  hairBack: {
    bob: {
      layers: [
        {
          markup:
            '<path d="M10.2 12C9.8 6.6 12.6 4.2 16 4.2C19.4 4.2 22.2 6.6 21.8 12L22 18.6C22 19.6 21.4 20.2 20.4 20.2H11.6C10.6 20.2 10 19.6 10 18.6Z" fill="{hair}"/>',
        },
      ],
    },
    long: {
      layers: [
        {
          markup:
            '<path d="M10.2 12C9.8 6.6 12.6 4.2 16 4.2C19.4 4.2 22.2 6.6 21.8 12L22.6 24.4C22.7 25.4 22 26 21 26H19V20.4H13V26H11C10 26 9.3 25.4 9.4 24.4Z" fill="{hair}"/>',
        },
      ],
    },
    wavy: {
      layers: [
        {
          markup:
            '<path d="M10.2 12C9.8 6.6 12.6 4.2 16 4.2C19.4 4.2 22.2 6.6 21.8 12L22.6 16C23.6 17 23.2 18.4 22.6 19C23.6 20 23.4 21.6 22.6 22.2C23.4 23.4 22.8 25.6 21 25.8H19V20.4H13V25.8H11C9.2 25.6 8.6 23.4 9.4 22.2C8.6 21.6 8.4 20 9.4 19C8.8 18.4 8.4 17 9.4 16Z" fill="{hair}"/>',
        },
      ],
    },
    ponytail: {
      layers: [
        {
          markup:
            '<path d="M20.4 6.4C23.4 6.6 24.6 9.4 24 12.8C23.6 15.2 22.6 17 21.2 17.8C21.8 15 21.8 12 20.6 9.6Z" fill="{hair}"/>',
        },
      ],
      showsEars: true,
    },
    bun: {
      layers: [
        {
          markup:
            '<path d="M16 0.9A2.7 2.7 0 1 1 16 6.3A2.7 2.7 0 1 1 16 0.9Z" fill="{hair}"/>',
        },
      ],
      showsEars: true,
    },
    pixie: { layers: [], showsEars: true },
  },
  facialHair: {
    stubble: {
      layers: [
        {
          markup:
            '<path d="M11.5 12.6C11.6 16.6 13.6 18.6 16 18.6C18.4 18.6 20.4 16.6 20.5 12.6C20 14.4 19 15.2 17.8 15.3C17 14.9 15 14.9 14.2 15.3C13 15.2 12 14.4 11.5 12.6Z" fill="{facialHair}" opacity="0.4"/>',
        },
      ],
      defaults: { facialHair: "hair" },
      inSilhouette: false,
    },
    beard: {
      layers: [
        {
          markup:
            '<path d="M11.3 12.2C11.3 17.4 13.4 20 16 20C18.6 20 20.7 17.4 20.7 12.2C20.2 14.2 19.1 15 17.9 15.1C17.1 14.5 14.9 14.5 14.1 15.1C12.9 15 11.8 14.2 11.3 12.2Z" fill="{facialHair}"/>',
        },
      ],
      defaults: { facialHair: "hair" },
    },
    shortBeard: {
      layers: [
        {
          markup:
            '<path d="M11.4 12.8C11.5 16.8 13.5 18.9 16 18.9C18.5 18.9 20.5 16.8 20.6 12.8C20.1 14.5 19.1 15.2 17.9 15.3C17.1 14.8 14.9 14.8 14.1 15.3C12.9 15.2 11.9 14.5 11.4 12.8Z" fill="{facialHair}"/>',
        },
      ],
      defaults: { facialHair: "hair" },
    },
    moustache: {
      layers: [
        {
          markup:
            '<path d="M13.2 15.6C13.8 14.4 15.2 14.3 16 14.9C16.8 14.3 18.2 14.4 18.8 15.6C17.8 15.4 17 15.5 16 16C15 15.5 14.2 15.4 13.2 15.6Z" fill="{facialHair}"/>',
        },
      ],
      defaults: { facialHair: "hair" },
      mouth:
        '<rect x="14.8" y="16.9" width="2.4" height="0.9" rx="0.45" fill="#8E4A42"/>',
    },
    handlebar: {
      layers: [
        {
          markup:
            '<path d="M12.2 15.9C12.6 14.8 13.4 14.2 14.6 14.3C15.2 14.3 15.7 14.6 16 14.9C16.3 14.6 16.8 14.3 17.4 14.3C18.6 14.2 19.4 14.8 19.8 15.9C19.2 15.6 18.6 15.6 18 15.8C17.2 16.1 16.6 16.4 16 16.6C15.4 16.4 14.8 16.1 14 15.8C13.4 15.6 12.8 15.6 12.2 15.9Z" fill="{facialHair}"/>',
        },
      ],
      defaults: { facialHair: "hair" },
      mouth:
        '<rect x="14.8" y="16.9" width="2.4" height="0.9" rx="0.45" fill="#8E4A42"/>',
    },
  },
};

// The shapes every figure has, whatever its parts.
export const AVATAR_FIGURE_SHAPES = {
  neck: '<rect x="14.2" y="15" width="3.6" height="7" fill="{skinShade}"/>',
  ears: '<ellipse cx="11.1" cy="12.6" rx="1.2" ry="1.7" fill="{skin}"/><ellipse cx="20.9" cy="12.6" rx="1.2" ry="1.7" fill="{skin}"/>',
  nose: '<path d="M15.3 14.3C15.7 14.7 16.5 14.7 16.9 14.3L16.3 12.4Z" fill="{skinShade}"/>',
  brows:
    '<rect x="12.9" y="9.6" width="2.5" height="1" rx="0.5" fill="{hairShade}"/><rect x="16.6" y="9.6" width="2.5" height="1" rx="0.5" fill="{hairShade}"/>',
  eyes: '<ellipse cx="14.1" cy="11.95" rx="0.75" ry="0.9" fill="#2A211E"/><ellipse cx="17.9" cy="11.95" rx="0.75" ry="0.9" fill="#2A211E"/>',
} as const;
