import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { ResultModuleType } from "@/types/results";

// What each module type shows, in one short line under its name where an
// author picks a module (the editor's add-module menu and the landing pages of
// the editor). A new type adds a line here.
export const ADD_MODULE_LINES: Record<ResultModuleType, MessageDescriptor> = {
  header: msg`Najlepszy wynik z obrazkiem i opisem`,
  single_axis: msg`Pasek od 0 do 100% dla jednej orientacji`,
  double_axis: msg`Dwie przeciwne strony i wynik między nimi`,
  multi_axis: msg`Kilka osi jedna pod drugą`,
  horizontal_bar: msg`Orientacje od najlepiej dopasowanej`,
  nolan_chart: msg`Mapa z dwóch osi`,
  archetype: msg`Najlepszy wynik jako postać z opisem`,
  traits: msg`Cechy zdobyte w odpowiedziach`,
};
