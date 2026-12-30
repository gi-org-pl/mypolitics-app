import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import type { Orientation } from "@/types/orientation";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { OTHER_SOURCE } from "@/utils/module-scene/sceneSource.fixtures";

import { ResultsHeader } from "./ResultsHeader";

const imageUrl = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 55 55"><rect width="55" height="55" fill="#dcdfe3"/><rect x="18.5" y="18.5" width="18" height="18" fill="none" stroke="white" stroke-width="2"/><path d="M18.5 18.5l18 18M36.5 18.5l-18 18" stroke="white" stroke-width="2"/></svg>',
)}`;

const orientation: Orientation = {
  id: "orientation",
  type: "ideology",
  name: "Orientation Name",
  imageUrl,
};

const withExtras: Orientation = {
  ...orientation,
  slogan: "Slogan",
  websiteUrl: "https://example.org",
};

const narrow = { viewport: { value: "iphone6" } };

const meta = {
  title: "Results/ResultsHeader",
  component: ResultsHeader,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    orientation,
    confidence: 75,
    activeTab: "results",
    onTabChange: fn(),
  },
} satisfies Meta<typeof ResultsHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Standard: Story = {
  globals: narrow,
};

// The result of somebody else, opened by its address.
export const OfSomebodyElse: Story = {
  render: (args) => (
    <ResultSourceContext value={OTHER_SOURCE}>
      <ResultsHeader {...args} />
    </ResultSourceContext>
  ),
};

export const WithExtras: Story = {
  globals: narrow,
  args: {
    orientation: withExtras,
    linkLabel: "Link Name",
  },
};

export const NoMatch: Story = {
  globals: narrow,
  args: {
    orientation: undefined,
    confidence: undefined,
  },
};

// Above 25% the orientation is named, in the colour of the lowest band.
export const WeakMatch: Story = {
  globals: narrow,
  args: { confidence: 38 },
};

export const Desktop: Story = {
  args: {
    orientation: withExtras,
    linkLabel: "Link Name",
  },
};

export const PartialMatch: Story = {
  args: {
    confidence: 75,
  },
};

export const Match: Story = {
  args: {
    confidence: 80,
  },
};

export const JustBelowPartial: Story = {
  args: {
    confidence: 49,
    orientation: withExtras,
    linkLabel: "Link Name",
  },
};

export const SloganOnly: Story = {
  args: {
    orientation: { ...orientation, slogan: "Slogan" },
  },
};

export const LinkOnly: Story = {
  args: {
    orientation: { ...orientation, websiteUrl: "https://example.org" },
    linkLabel: "Link Name",
  },
};

export const InvalidLink: Story = {
  args: {
    orientation: { ...withExtras, websiteUrl: "javascript:alert(1)" },
    linkLabel: "Link Name",
  },
};

export const LinkWithoutLabel: Story = {
  args: {
    orientation: {
      ...orientation,
      websiteUrl: "https://example.org/program",
    },
  },
};

export const LongName: Story = {
  globals: narrow,
  args: {
    orientation: {
      ...orientation,
      name: "Socjaldemokratyczny liberalizm instytucjonalny o bardzo długiej autorskiej nazwie, która nie mieści się w dwóch liniach",
    },
  },
};

export const LongSlogan: Story = {
  globals: narrow,
  args: {
    orientation: {
      ...withExtras,
      slogan:
        "Wolność, równość\ni solidarność dla każdego, kto chce budować wspólną przyszłość",
    },
    linkLabel: "Przeczytaj cały program tej orientacji na stronie autora",
  },
};

export const NoImage: Story = {
  args: {
    orientation: { ...orientation, imageUrl: undefined },
  },
};

export const ComparisonTabActive: Story = {
  args: {
    activeTab: "comparison",
  },
};

export const LongWordBesideExtras: Story = {
  args: {
    orientation: {
      ...withExtras,
      name: "Socjaldemokratyczny liberalizm",
      slogan:
        "Wolność, równość i solidarność dla każdego, kto chce budować wspólną przyszłość",
    },
    linkLabel: "Link Name",
  },
};

export const ImageFailsToLoad: Story = {
  args: {
    orientation: { ...orientation, imageUrl: "data:image/png;base64," },
  },
};

const LOW_MATCH_NOTICE =
  "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).";

// A header set to name its orientation below a partial match: the name, the
// confidence in the colour of that band, the slogan, and the line for it.
// The name and the slogan are the longest pair of the identity quiz: 25 and
// 42 characters, which neither line holds at a narrow width.
export const LowMatchNamed: Story = {
  globals: narrow,
  args: {
    orientation: {
      ...orientation,
      name: "Międzynarodowy socjalista",
      slogan: "Pracownicy wszystkich narodów łączcie się!",
    },
    confidence: 43.67,
    lowMatch: "named",
    lowMatchLabel: LOW_MATCH_NOTICE,
  },
};

export const LowMatchNamedDesktop: Story = {
  args: LowMatchNamed.args,
};

export const LowMatchNamedNoNotice: Story = {
  globals: narrow,
  args: { ...LowMatchNamed.args, lowMatchLabel: undefined },
};

// An orientation of a quiz made in the editor: its avatar in the ring.
export const Avatar: Story = {
  args: {
    orientation: {
      ...orientation,
      name: "Międzynarodowy socjalista",
      color: AVATAR_IDENTITIES[0].disc,
      avatar: { kind: "drawing" as const, config: AVATAR_IDENTITIES[0].config },
    },
    confidence: 86,
  },
};
