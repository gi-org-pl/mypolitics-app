// DESIGN ONLY - never committed. The views of the moderation panel (epic #638), composed from the real
// components of PRs #645, #649 and #634 inside the page container of src/pages/admin.tsx, so the Figma
// frames of page "Moderacja - admin i recenzja (v1)" are the real render. Fictional data only.
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { fireEvent, within } from "storybook/test";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate/AdminAccessGate";
import { AdminOwnerDialog } from "@/components/admin/AdminOwnerDialog/AdminOwnerDialog";
import { AdminQuizList } from "@/components/admin/AdminQuizList/AdminQuizList";
import { AdminQuizMoveDialog } from "@/components/admin/AdminQuizMoveDialog/AdminQuizMoveDialog";
import { AdminQuizReview } from "@/components/admin/AdminQuizReview/AdminQuizReview";
import { AdminShell } from "@/components/admin/AdminShell/AdminShell";
import type {
  AdminAccess,
  AdminAccountsOutcome,
  AdminQuizMove,
  AdminQuizNotice,
  AdminQuizState,
  AdminSurveysOutcome,
} from "@/types/admin";
import type { SurveyQuestion } from "@/types/survey";

const noop = () => undefined;

const Page = ({ children }: { children: ReactNode }) => (
  <MemoryRouter>
    <div className="mx-auto box-content max-w-300 px-4 pt-4 pb-8 md:pt-8 md:pb-16">
      {children}
    </div>
  </MemoryRouter>
);

const Shell = ({ children }: { children: ReactNode }) => (
  <Page>
    <AdminShell tab="quizzes" onTabChange={noop}>
      {children}
    </AdminShell>
  </Page>
);

const Gate = ({ access }: { access: AdminAccess }) => (
  <Page>
    <AdminAccessGate
      access={access}
      signInPath="/sign-in?next=/admin"
      onGoogleSignIn={noop}
      onRetry={noop}
    >
      {null}
    </AdminAccessGate>
  </Page>
);

const LISTED: AdminSurveysOutcome = {
  kind: "listed",
  surveys: [
    { id: "1", title: "Jak oszczędzać wodę w mieście?", status: "IN_REVIEW" },
    {
      id: "2",
      title:
        "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze?",
      status: "IN_REVIEW",
    },
    { id: "3", title: "Budżet obywatelski mojej gminy", status: "IN_REVIEW" },
    { id: "4", title: "Kompas wartości 2026", status: "APPROVED" },
    { id: "5", title: "Energia i klimat", status: "APPROVED" },
    { id: "6", title: "Samorząd studencki", status: "DRAFT" },
  ],
};

const List = (props: {
  outcome?: AdminSurveysOutcome;
  filter?: "in-review" | "approved";
  search?: string;
}) => (
  <Shell>
    <AdminQuizList
      outcome={"outcome" in props ? props.outcome : LISTED}
      filter={props.filter ?? "in-review"}
      search={props.search ?? ""}
      onFilterChange={noop}
      onSearchChange={noop}
      onRetry={noop}
    />
  </Shell>
);

const SCALE = [
  "Zdecydowanie tak",
  "Raczej tak",
  "Raczej nie",
  "Zdecydowanie nie",
];
const question = (
  id: string,
  text: string,
  explanation?: string,
): SurveyQuestion => ({
  id,
  text,
  explanation,
  answerType: "agree-or-disagree",
  possibleAnswers: SCALE.map((answer, index) => ({
    id: `${id}-${index}`,
    text: answer,
    weight: 1 - index / 2,
    orientationIds: [],
  })),
});

const READY: Extract<AdminQuizState, { kind: "ready" }> = {
  kind: "ready",
  status: "IN_REVIEW",
  details: {
    isPublic: true,
    description:
      "Pięć pytań o to, jak miasto może oszczędzać wodę: deszczówka, zieleń i opłaty.",
    survey: {
      id: "quiz-water",
      name: "Jak oszczędzać wodę w mieście?",
      isOfficial: false,
      supportedLanguages: ["pl"],
      categories: [],
      resultModules: [],
      orientations: [
        { id: "o1", type: "ideology", name: "Miasto zielone" },
        { id: "o2", type: "ideology", name: "Miasto betonowe" },
        { id: "o3", type: "ideology", name: "Opłaty za zużycie" },
        { id: "o4", type: "ideology", name: "Woda bez opłat" },
      ],
      axes: [
        {
          id: "a1",
          name: "Zieleń i retencja",
          type: "axis",
          negativeOrientationIds: ["o2"],
          positiveOrientationIds: ["o1"],
          isMain: true,
        },
        {
          id: "a2",
          name: "Kto płaci za wodę",
          type: "axis",
          negativeOrientationIds: ["o4"],
          positiveOrientationIds: ["o3"],
          isMain: false,
        },
      ],
      questions: [
        question(
          "q1",
          "Miasto powinno zbierać deszczówkę z dachów budynków publicznych.",
        ),
        question(
          "q2",
          "Każdy nowy parking powinien mieć nawierzchnię, która przepuszcza wodę.",
          "Chodzi o płyty ażurowe i żwir zamiast asfaltu.",
        ),
        question("q3", "Opłata za wodę powinna rosnąć razem z jej zużyciem."),
      ],
    },
  },
};

const Review = ({
  state = READY,
  notice,
  move,
  owner,
}: {
  state?: AdminQuizState;
  notice?: AdminQuizNotice;
  move?: AdminQuizMove;
  owner?: boolean;
}) => (
  <Shell>
    <AdminQuizReview
      state={state}
      notice={notice}
      onRetry={noop}
      onOpen={noop}
    />
    {move && (
      <AdminQuizMoveDialog
        move={move}
        isSending={false}
        onConfirm={noop}
        onCancel={noop}
      />
    )}
    {owner && (
      <AdminOwnerDialog
        isSending={false}
        onConfirm={noop}
        onCancel={noop}
        searchAccounts={() => Promise.resolve(FOUND)}
      />
    )}
  </Shell>
);

const account = (
  id: string,
  name: string | undefined,
  email: string,
  emailVerified = true,
) => ({
  id,
  email,
  name,
  roles: ["CREATOR" as const],
  status: "ACTIVE" as const,
  emailVerified,
  mfaEnabled: false,
  createdAt: "2026-10-12",
});

const FOUND: AdminAccountsOutcome = {
  kind: "listed",
  page: {
    accounts: [
      account("1", "Jan Kowalski", "jan.kowalski@example.com"),
      account("2", "Anna Kowalczyk", "anna.kowalczyk@example.com"),
      account("3", undefined, "kowal.nowe.konto@example.com", false),
    ],
    page: 1,
    pageSize: 8,
    totalCount: 3,
    totalPages: 1,
  },
};

const meta: Meta = { title: "Design/ModerationViews" };
export default meta;
type Story = StoryObj;

export const M02Forbidden: Story = {
  render: () => <Gate access={{ status: "forbidden" }} />,
};
export const M03GoogleRequired: Story = {
  render: () => <Gate access={{ status: "google-required" }} />,
};
export const M04Failed: Story = {
  render: () => <Gate access={{ status: "failed" }} />,
};
export const M10InReview: Story = { render: () => <List /> };
export const M10bPublishedSearched: Story = {
  render: () => <List filter="approved" search="kompas" />,
};
export const M11NothingWaits: Story = {
  render: () => (
    <List
      outcome={{
        kind: "listed",
        surveys:
          LISTED.kind === "listed"
            ? LISTED.surveys.filter((s) => s.status !== "IN_REVIEW")
            : [],
      }}
    />
  ),
};
export const M12Failed: Story = {
  render: () => <List outcome={{ kind: "failed" }} />,
};
export const M13Loading: Story = { render: () => <List outcome={undefined} /> };
export const M20Review: Story = { render: () => <Review /> };
export const M20bApprovedLinkOnly: Story = {
  render: () => (
    <Review
      state={{
        ...READY,
        status: "APPROVED",
        details: { ...READY.details, isPublic: false },
      }}
      notice="approve"
    />
  ),
};
export const M20cSentBack: Story = {
  render: () => (
    <Review
      state={{ ...READY, status: "DRAFT", reviewNote: "Popraw pytanie 3." }}
      notice="send-back"
    />
  ),
};
export const M20dChangedMeanwhile: Story = {
  render: () => <Review notice="conflict" />,
};
export const M21Approve: Story = { render: () => <Review move="approve" /> };
export const M22SendBack: Story = { render: () => <Review move="send-back" /> };
export const M23Unpublish: Story = {
  render: () => (
    <Review state={{ ...READY, status: "APPROVED" }} move="unpublish" />
  ),
};
export const M24Owner: Story = {
  render: () => <Review owner />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    fireEvent.change(page.getByRole("searchbox"), {
      target: { value: "kowal" },
    });
    fireEvent.click(
      await page.findByRole(
        "button",
        { name: /Jan Kowalski/ },
        { timeout: 2000 },
      ),
    );
  },
};
export const M25NotFound: Story = {
  render: () => <Review state={{ kind: "not-found" }} />,
};
