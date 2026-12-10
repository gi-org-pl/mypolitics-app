import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { PATHS } from "@/constants/paths";
import {
  VIEW_VISIT_STORAGE_KEY_PREFIX,
  VIEW_VISITED,
} from "@/constants/storage";
import type { Account, AccountClient, AuthSession } from "@/types/auth";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { Header } from "./Header";
import type { HeaderStoryProps } from "./Header.types";

const HOME_ROUTE_ID = "routes/_index";
const HOME_VISIT_KEY = `${VIEW_VISIT_STORAGE_KEY_PREFIX}${HOME_ROUTE_ID}`;

// The session the header reads, without a client behind it: signing out in
// a story only pretends to.
const STORY_CLIENT = {} as AccountClient;

const HeaderStory = ({
  initialPath,
  routeId,
  session = { status: "unknown" },
}: HeaderStoryProps) => (
  <MemoryRouter initialEntries={[initialPath]}>
    <AuthSessionContext
      value={{
        session,
        client: STORY_CLIENT,
        setSignedIn: () => undefined,
        signOut: async () => true,
        refresh: async () => undefined,
      }}
    >
      <Header routeId={routeId} />
    </AuthSessionContext>
  </MemoryRouter>
);

const ACCOUNT: Account = {
  id: "story-account",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  emailVerified: true,
  signedInWith: "google",
  termsUpToDate: true,
  mfaEnabled: false,
  roles: ["CREATOR"],
};

const signedIn = (account: Partial<Account> = {}): AuthSession => ({
  status: "signed-in",
  account: { ...ACCOUNT, ...account },
});

const meta: Meta<typeof HeaderStory> = {
  title: "Shared/Header",
  component: HeaderStory,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    initialPath: PATHS.home,
  },
};

export default meta;

type Story = StoryObj<typeof HeaderStory>;

export const Default: Story = {};

export const ActiveDebaty: Story = {
  args: {
    initialPath: PATHS.debates,
  },
};

export const ActiveQuizy: Story = {
  args: {
    initialPath: PATHS.quizzes,
  },
};

export const ActiveEdu: Story = {
  args: {
    initialPath: PATHS.eduGuide,
  },
};

export const MenuOpen: Story = {
  args: {
    initialPath: PATHS.quizzes,
  },
  globals: {
    viewport: { value: "mobile1" },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

// Header / Desktop / Signed out
export const BarSignedOut: Story = {
  args: { session: { status: "signed-out" } },
};

// Header / Desktop / Signed in - account menu open
export const BarSignedInMenuOpen: Story = {
  args: { session: signedIn() },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Ala Nowak" }),
    );
  },
};

// An admin: the account menu leads to the moderation panel.
export const BarAdminMenuOpen: Story = {
  args: { session: signedIn({ roles: ["CREATOR", "ADMIN"] }) },
  play: BarSignedInMenuOpen.play,
};

// Header / Mobile / Signed out - menu open
export const MenuSignedOut: Story = {
  args: { session: { status: "signed-out" } },
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Otwórz menu nawigacji",
      }),
    );
  },
};

// Header / Mobile / Signed in - menu open
export const MenuSignedIn: Story = {
  args: { session: signedIn() },
  globals: { viewport: { value: "mobile1" } },
  play: MenuSignedOut.play,
};

// An admin on a phone: the moderation panel above signing out.
export const MenuAdmin: Story = {
  args: { session: signedIn({ roles: ["CREATOR", "ADMIN"] }) },
  globals: { viewport: { value: "mobile1" } },
  play: MenuSignedOut.play,
};

// Not drawn: a name too long for the pill, and a session that started with
// a password.
export const LongName: Story = {
  args: {
    session: signedIn({
      name: "Aleksandra Konstantynopolitańczykiewiczówna",
    }),
  },
  play: BarSignedInMenuOpen.play,
};

export const PasswordSession: Story = {
  args: { session: signedIn({ signedInWith: "password" }) },
  play: BarSignedInMenuOpen.play,
};

// The first visit of the home page in the session: the logo plays its
// animation once and rests on the blue logo.
export const FirstVisit: Story = {
  args: {
    routeId: HOME_ROUTE_ID,
  },
  beforeEach: () => {
    sessionStorage.removeItem(HOME_VISIT_KEY);

    return () => sessionStorage.removeItem(HOME_VISIT_KEY);
  },
};

// A later visit of the home page in the same session: the blue logo at once.
export const AlreadySeen: Story = {
  args: {
    routeId: HOME_ROUTE_ID,
  },
  beforeEach: () => {
    sessionStorage.setItem(HOME_VISIT_KEY, VIEW_VISITED);

    return () => sessionStorage.removeItem(HOME_VISIT_KEY);
  },
};
