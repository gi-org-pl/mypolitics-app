import { createHash } from "node:crypto";
import { render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import type { AvatarConfig } from "@/types/avatar";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { drawAvatarBadge } from "@/utils/avatar/drawing/drawAvatarBadge";
import { loadAvatarDrawing } from "@/utils/avatar/drawing/loadAvatarDrawing";

import { AvatarRenderer } from "./AvatarRenderer";
import { AVATAR_SYSTEM_PREVIEWS, V8_PREVIEWS } from "./AvatarRenderer.fixtures";
import type { AvatarRendererProps } from "./AvatarRenderer.types";

const SVG_ADDRESS = "data:image/svg+xml,";

const ROWERZYSTA: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  ...AVATAR_PRESETS.m,
  preset: "m",
};

const renderAvatar = (props: Partial<AvatarRendererProps> = {}) =>
  render(<AvatarRenderer config={ROWERZYSTA} color="#2a9d8f" {...props} />);

const getAvatar = () => screen.getByTestId("avatar-renderer");

// The SVG the avatar shows, once its style is loaded.
const findDrawing = async () => {
  const image = await waitFor(() => {
    const found = getAvatar().querySelector("img");

    expect(found).not.toBeNull();

    return found as HTMLImageElement;
  });
  const source = image.getAttribute("src") ?? "";

  expect(source.startsWith(SVG_ADDRESS)).toBe(true);

  return decodeURIComponent(source.slice(SVG_ADDRESS.length));
};

// The badge of a figure or a silhouette: from its clipped circle to the end.
const BADGE = /<g clip-path="url\(#[^)]+\)"><circle cx="22\.15"[\s\S]*<\/svg>$/;

// The figure without its badge, the ids of the clip paths numbered in
// order, as in the fixtures.
const fingerprint = (drawing: string) => {
  const svg = drawing.replace(BADGE, "</svg>");
  let numbered = svg;

  for (const [index, [, id]] of [...svg.matchAll(/id="([^"]+)"/g)].entries()) {
    numbered = numbered
      .replaceAll(`id="${id}"`, `id="i${index}"`)
      .replaceAll(`url(#${id})`, `url(#i${index})`);
  }

  return createHash("sha256").update(numbered).digest("hex");
};

const drawingOf = async (config: AvatarConfig, color: string) => {
  const { unmount } = render(<AvatarRenderer config={config} color={color} />);
  const svg = await findDrawing();

  unmount();

  return svg;
};

describe("<AvatarRenderer />", () => {
  describe("given the orientations and part thumbnails of the V8 design", () => {
    it("Matches the V8 previews of the sample orientations", async () => {
      expect(V8_PREVIEWS).toHaveLength(91);

      for (const { name, config, color, sha256 } of V8_PREVIEWS) {
        expect([name, fingerprint(await drawingOf(config, color))]).toEqual([
          name,
          sha256,
        ]);
      }
    });
  });

  describe("given every identity of the approved avatar system", () => {
    it("draws each figure as the system does, in styles 01 and 04", async () => {
      expect(Object.keys(AVATAR_SYSTEM_PREVIEWS)).toHaveLength(60);

      for (const { slug, disc, config } of AVATAR_IDENTITIES) {
        for (const style of ["01", "04"] as const) {
          const svg = await drawingOf({ ...config, style }, disc);

          expect([slug, style, fingerprint(svg)]).toEqual([
            slug,
            style,
            AVATAR_SYSTEM_PREVIEWS[`${slug}/${style}`],
          ]);
        }
      }
    });
  });

  describe("given a figure or a silhouette", () => {
    it.each(["01", "04"] as const)(
      "draws the badge of style %s with the symbol's icon of the app's set, an old symbol as the icon that stands in for it",
      async (style) => {
        const drawing = await drawingOf({ ...ROWERZYSTA, style }, "#2a9d8f");

        expect(drawing).toContain(
          drawAvatarBadge("#2a9d8f", "fa-bicycle", "disc"),
        );
        expect(drawing).toContain(ORIENTATION_ICONS["fa-bicycle"].body);
      },
    );
  });

  describe("given unknown ids", () => {
    it("No external SVG; unknown ids fall back per part", async () => {
      const unknown = await drawingOf(
        {
          ...ROWERZYSTA,
          symbol: "https://example.org/logo.svg",
          parts: { ...ROWERZYSTA.parts, face: "<script>", top: "cape" },
          colors: { ...ROWERZYSTA.colors, skin: "green" },
        },
        "#2a9d8f",
      );
      const fallback = await drawingOf(
        { ...ROWERZYSTA, symbol: "fa-star" },
        "#2a9d8f",
      );

      expect(unknown).toBe(fallback);
      // Only its own clip paths are referenced; nothing is loaded.
      expect(unknown).not.toMatch(
        /href|<image|<script|<foreignObject|url\((?!#)/,
      );
    });

    it("keeps the parts that are known", async () => {
      const glasses = await drawingOf(
        {
          ...ROWERZYSTA,
          parts: { ...ROWERZYSTA.parts, face: "triangle", glasses: "round" },
        },
        "#2a9d8f",
      );

      expect(glasses).toBe(
        await drawingOf(
          { ...ROWERZYSTA, parts: { ...ROWERZYSTA.parts, glasses: "round" } },
          "#2a9d8f",
        ),
      );
    });
  });

  describe("given a colour that is not a hex colour, or none", () => {
    it.each(["rgb(0 0 0)", "url(javascript:alert(1))", undefined])(
      "draws the disc in the palette's dark grey: %s",
      async (color) => {
        renderAvatar({ color });

        expect(getAvatar()).toHaveStyle({ "--avatar-disc": "#324C52" });
        expect(await findDrawing()).toContain('fill="#324C52"');
      },
    );
  });

  describe("given a short hex colour", () => {
    it("draws the disc in it", async () => {
      renderAvatar({ color: "#0af", config: { ...ROWERZYSTA, style: "04" } });

      expect(getAvatar()).toHaveStyle({ "--avatar-disc": "#00aaff" });
      expect(await findDrawing()).toContain(
        '<circle cx="16" cy="16" r="16" fill="#00aaff"/>',
      );
    });
  });

  describe("given each size", () => {
    it.each([
      [96, "size-24"],
      [48, "size-12"],
      [32, "size-8"],
      [28, "size-7"],
      ["fill", "size-full"],
    ] as const)(
      "draws %s px from the same drawing",
      async (size, className) => {
        renderAvatar({ size });

        expect(getAvatar()).toHaveClass(className, "rounded-full");
        expect(await findDrawing()).toContain('viewBox="0 0 32 32"');
      },
    );

    it("is 32 px unless told otherwise", () => {
      renderAvatar();

      expect(getAvatar()).toHaveClass("size-8");
    });
  });

  describe("given a label", () => {
    it("is an image named by it", () => {
      renderAvatar({ label: "Rowerzysta" });

      expect(screen.getByRole("img", { name: "Rowerzysta" })).toBe(getAvatar());
    });
  });

  describe("given no label", () => {
    it("is decoration", async () => {
      renderAvatar();

      await findDrawing();

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(getAvatar().querySelector("img")).toHaveAttribute("alt", "");
    });
  });

  describe("given a drawing that is ready", () => {
    const avatar = <AvatarRenderer config={ROWERZYSTA} color="#2a9d8f" />;

    beforeEach(async () => {
      await loadAvatarDrawing(ROWERZYSTA, "#2a9d8f");
    });

    it("is the disc alone in the prerendered HTML, as in a browser that has loaded nothing yet", () => {
      const html = renderToString(avatar);

      expect(html).toContain("--avatar-disc:#2a9d8f");
      expect(html).not.toContain("<img");
    });

    it("hydrates the prerendered HTML without an error and shows the drawing after", () => {
      const container = document.createElement("div");
      const onRecoverableError = vi.fn();

      container.innerHTML = renderToString(avatar).replace(/<img[^>]*>/, "");
      document.body.append(container);
      render(avatar, { container, hydrate: true, onRecoverableError });

      expect(onRecoverableError).not.toHaveBeenCalled();
      expect(getAvatar().querySelector("img")).not.toBeNull();
    });
  });

  describe("given an emoji", () => {
    it("draws the emoji on the disc in the orientation colour, and no drawing", () => {
      render(<AvatarRenderer emoji={"\u{1f1f5}\u{1f1f1}"} color="#945BA4" />);

      const avatar = getAvatar();
      const emoji = avatar.querySelector("span[aria-hidden]");

      expect(emoji).toHaveTextContent("\u{1f1f5}\u{1f1f1}");
      expect(emoji?.className).toContain("text-[60cqw]");
      expect(avatar.className).toContain("@container");
      expect(avatar.style.getPropertyValue("--avatar-disc")).toBe("#945BA4");
      expect(avatar.querySelector("img")).toBeNull();
    });

    it("draws a ZWJ sequence with a skin tone as one emoji", () => {
      render(
        <AvatarRenderer
          emoji={"\u{1f469}\u{1f3fd}\u200d\u{1f33e}"}
          label="Rolniczka"
        />,
      );

      expect(screen.getByRole("img", { name: "Rolniczka" })).toHaveTextContent(
        "\u{1f469}\u{1f3fd}\u200d\u{1f33e}",
      );
    });
  });

  describe("given neither a drawing nor an emoji", () => {
    it("is the disc alone", () => {
      render(<AvatarRenderer color="#945BA4" />);

      expect(getAvatar().childElementCount).toBe(0);
    });
  });
});
