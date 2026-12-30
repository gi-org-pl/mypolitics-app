import { useLingui } from "@lingui/react/macro";
import { use, useCallback, useEffect, useMemo, useState } from "react";

import { ComparisonMode, type DifferenceFilter } from "@/types/comparison";
import { getOfferedOrientations } from "@/utils/comparison/getOfferedOrientations";
import { getOrientationGroupLabels } from "@/utils/comparison/orientation/getOrientationGroupLabels";
import { toOrientationChoice } from "@/utils/comparison/orientation/toOrientationChoice";
import { findOwnResult } from "@/utils/comparison/own-results/findOwnResult";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { writeStoredComparison } from "@/utils/comparison/people/writeStoredComparison";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";

import {
  type ComparisonState,
  ComparisonStatus,
  type ComparisonView,
  type FriendNamer,
  type ResultsComparisonControls,
  type ResultsComparisonProps,
} from "../../ResultsComparison.types";
import { closeFriendEntry } from "../friend/closeFriendEntry";
import { enterAnotherFriendId } from "../friend/enterAnotherFriendId";
import { openFriendEntry } from "../friend/openFriendEntry";
import { removeFriend } from "../friend/removeFriend";
import { renameFriend } from "../friend/renameFriend";
import { toDrawnOthers } from "../friend/toDrawnOthers";
import { toPagePerson } from "../friend/toPagePerson";
import { getComparisonSetup } from "../link/getComparisonSetup";
import { toComparisonAddress } from "../link/toComparisonAddress";
import { toComparisonPeople } from "../link/toComparisonPeople";
import { toJoinPaths } from "../link/toJoinPaths";
import { closePair } from "../pair/closePair";
import { openPair } from "../pair/openPair";
import { updateShownComparison } from "../pair/updateShownComparison";
import { chooseComparisonMode } from "../transitions/chooseComparisonMode";
import { chooseComparisonView } from "../transitions/chooseComparisonView";
import { chooseQuestionFilter } from "../transitions/chooseQuestionFilter";
import { endComparison } from "../transitions/endComparison";
import { enterFriendId } from "../transitions/enterFriendId";
import { getInitialComparisonState } from "../transitions/getInitialComparisonState";
import { pickComparisonOrientation } from "../transitions/pickComparisonOrientation";
import { showComparisonQuestions } from "../transitions/showComparisonQuestions";
import { switchComparisonOrientation } from "../transitions/switchComparisonOrientation";
import { toOpenChoice } from "../transitions/toOpenChoice";
import { useComparisonReads } from "./useComparisonReads";

// The comparison of one result: which state of the spec's table it is in, and
// what the taker can do. A friend, a group of friends or an orientation;
// starting a comparison is only possible once the one before it has ended.
//
// The friends of a comparison - their results, slots and names - are kept in
// this browser for the result of the taker. The tab reads them again when it
// opens, and forgets them when the comparison ends. The results are asked
// for once per identifier entered, and a read that is left - the tab is
// closed, the screen goes - is cancelled.
//
// A comparison is passed on as a link of result identifiers and the names
// the people go by. Opened on a result of this browser, the people of the link join the
// comparison kept for it, and the link has done its job. Opened by anyone
// else, it is a comparison of its own, kept under the link: the result of the
// page is one of its people, and the viewer is offered to join. A comparison
// started on a result this browser did not hand in is the same: its person
// is one of the people, not "you".
export const useResultsComparison = ({
  survey,
  result,
  resolved,
  linkPeople,
  onLinkUsed,
}: ResultsComparisonProps): ResultsComparisonControls => {
  const { t } = useLingui();
  const isOwn = use(ResultSourceContext)?.isOwn !== false;
  const [setup] = useState(() =>
    getComparisonSetup(getComparisonStorage(), result.id, linkPeople),
  );
  const [state, setState] = useState<ComparisonState>(() =>
    getInitialComparisonState(setup.stored),
  );
  const orientations = useMemo(() => getOfferedOrientations(survey), [survey]);
  const orientationChoices = useMemo(
    () =>
      orientations.map((orientation) =>
        toOrientationChoice(survey, result, orientation),
      ),
    [orientations, survey, result],
  );
  const orientationGroupLabels = useMemo(
    () => getOrientationGroupLabels(survey, orientations),
    [survey, orientations],
  );
  const nameFriend = useCallback<FriendNamer>(
    (letter) => (letter ? t`Znajomy ${letter}` : t`Znajomy`),
    [t],
  );
  const context = useMemo(
    () => ({
      survey,
      result,
      resolved,
      ...(!isOwn && { pagePerson: toPagePerson(result.id, nameFriend) }),
    }),
    [survey, result, resolved, isOwn, nameFriend],
  );
  const stored =
    state.status === ComparisonStatus.Comparing ? state.stored : undefined;
  const isRestoring = state.status === ComparisonStatus.Restoring;

  useComparisonReads({ state, setState, context, nameFriend });

  useEffect(() => {
    if (isRestoring) return;

    writeStoredComparison(
      getComparisonStorage(),
      setup.key,
      stored ?? createStoredComparison(ComparisonMode.Friend),
    );
  }, [stored, isRestoring, setup.key]);

  // The link leaves the address only once the comparison it was added to is
  // kept: while the friends are read again nothing is written, and a reload
  // then would lose the people of the link.
  useEffect(() => {
    if (setup.isLinkMerged && !isRestoring) onLinkUsed?.();
  }, [setup.isLinkMerged, isRestoring, onLinkUsed]);

  const linkedPeople = toComparisonPeople(state, result.id);
  const link =
    typeof window === "undefined"
      ? undefined
      : toComparisonAddress(window.location.origin, linkedPeople);
  const join =
    state.status === ComparisonStatus.Comparing && state.taker
      ? toJoinPaths(
          linkedPeople,
          findOwnResult(getComparisonStorage(), survey.id),
          getQuizAddress(survey),
        )
      : undefined;

  const chooseMode = useCallback(
    (mode: ComparisonMode) =>
      setState((current) => chooseComparisonMode(current, mode)),
    [],
  );
  const enterId = useCallback(
    (text: string) =>
      setState((current) => enterFriendId(current, text, result.id, isOwn)),
    [result.id, isOwn],
  );
  const pickOrientation = useCallback(
    (orientationId: string) =>
      setState((current) =>
        pickComparisonOrientation(
          current,
          orientationId,
          orientations,
          context,
        ),
      ),
    [orientations, context],
  );
  const compareWithOrientation = useCallback(
    (orientationId: string) =>
      setState((current) =>
        pickComparisonOrientation(
          toOpenChoice(current),
          orientationId,
          orientations,
          context,
        ),
      ),
    [orientations, context],
  );
  const chooseView = useCallback(
    (view: ComparisonView) =>
      setState((current) =>
        updateShownComparison(current, (shown) =>
          chooseComparisonView(shown, view),
        ),
      ),
    [],
  );
  const end = useCallback(() => setState(endComparison), []);
  const showQuestions = useCallback(
    (filter: DifferenceFilter) =>
      setState((current) =>
        updateShownComparison(current, (shown) =>
          showComparisonQuestions(shown, filter),
        ),
      ),
    [],
  );
  const chooseFilter = useCallback(
    (filter: DifferenceFilter) =>
      setState((current) =>
        updateShownComparison(current, (shown) =>
          chooseQuestionFilter(shown, filter),
        ),
      ),
    [],
  );
  const openGroupPair = useCallback(
    (first: number, second: number) =>
      setState((current) => openPair(current, first, second, context)),
    [context],
  );
  const closeGroupPair = useCallback(() => setState(closePair), []);
  const switchOrientation = useCallback(
    (orientationId: string) =>
      setState((current) =>
        switchComparisonOrientation(
          current,
          orientationId,
          orientations,
          context,
        ),
      ),
    [orientations, context],
  );
  const openEntry = useCallback(() => setState(openFriendEntry), []);
  const closeEntry = useCallback(() => setState(closeFriendEntry), []);
  const enterAnotherId = useCallback(
    (text: string) =>
      setState((current) => enterAnotherFriendId(current, text, result.id)),
    [result.id],
  );
  const rename = useCallback(
    (resultId: string, name: string) =>
      setState((current) =>
        renameFriend(current, resultId, name, context, nameFriend),
      ),
    [context, nameFriend],
  );
  const remove = useCallback(
    (resultId: string) =>
      setState((current) =>
        removeFriend(current, resultId, context, nameFriend),
      ),
    [context, nameFriend],
  );

  return {
    state,
    orientations,
    people: toDrawnOthers(state),
    canAddFriend: openFriendEntry(state) !== state,
    link,
    join,
    orientationChoices,
    orientationGroupLabels,
    chooseMode,
    enterFriendId: enterId,
    pickOrientation,
    compareWithOrientation,
    chooseView,
    end,
    openFriendEntry: openEntry,
    closeFriendEntry: closeEntry,
    enterAnotherFriendId: enterAnotherId,
    renameFriend: rename,
    removeFriend: remove,
    switchOrientation,
    showQuestions,
    chooseQuestionFilter: chooseFilter,
    openPair: openGroupPair,
    closePair: closeGroupPair,
  };
};
