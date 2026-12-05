import type { OwnResultModule } from "@/types/results";

// The result modules of the identity quiz (slug `mypolitics`), as the result
// page of the old site showed them: the header names the closest identity
// even below a partial match, with a notice; then the axes of its ideologies
// by category, its identity card, its compass and the parties linked to the
// closest identity, with a text for when there is none. Every identifier
// points at the survey `60beb898-a4e4-4160-88c4-07a9931ab499`, the latest of
// the quiz on 2026-10-13. The comment beside an identifier says which record
// it is.
export const TEMPORARY_MYPOLITICS_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "e7a3dbe2-b263-444a-b686-f7c801c17879", // the header of the identity quiz
    type: "header",
    position: 0,
    orientationIds: [
      "f108a0b0-1ac7-4111-88cb-a4bbfe7f059b",
      "99681a0e-6851-4967-8fcc-cf77ac4717a5",
      "14fc7ded-e9c0-447c-aa18-380d7241be00",
      "5f733105-050f-4d65-8d1c-5f387212ea0b",
      "296019ab-8963-4590-896e-51426517d11b",
      "90e1762d-9e22-4f32-8130-e7828595ea1f",
      "6f1cb5a4-232a-41b5-a848-f2329406d12d",
      "59d45ff8-6e4c-47b8-895e-1846a2d0fe94",
      "322b9b00-b131-4d8b-9eb5-c38ba552dc93",
      "4cf08882-e9f9-4f5d-a27c-eac3f24e3a77",
      "8625fa1f-e39e-4183-8a37-5d78fa6c3c85",
      "4a1c3bef-42fc-49d2-b8c7-279a446aa9e3",
      "a6ef4109-7141-4b0b-9924-b87a700d90b5",
      "2e46f89d-913e-4d82-85a6-70a8c25902f5",
      "010a5a3d-0729-4315-b231-c9dd081d0d55",
    ],
    axisIds: [],
    config: [
      {
        key: "lowMatch",
        value: "named",
      },
    ],
    copies: [
      {
        key: "label.lowMatch",
        value: {
          pl: "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).",
          en: "Your views are not similar enough to any identity (less than 50% confidence).",
        },
      },
    ],
  },
  {
    id: "34247794-ee0f-451b-9e48-b8685067c8de", // its axes
    type: "multi_axis",
    position: 1,
    column: "start",
    axisIds: [
      "6c2611c8-2989-48a9-ab9f-dbf45dbb3496",
      "c4b9c12a-96e5-4b8a-88ea-0a0b262b13d0",
      "fe9a1d36-e127-4aee-bd88-a5638415ecc2",
      "10e3dd16-08a4-45de-90af-2a1dcda7177b",
      "5bee0f10-a7d2-43ee-a731-384c2e68067a",
      "5b50de95-3b38-414f-aa17-f2e1dc88bac8",
      "34986b5c-5f60-407e-86e1-537b70a133da",
      "21103775-2988-41a6-97e8-d6e955d915d6",
      "8994da07-5c80-475f-9aca-cff8b519a1a2",
      "25233c46-e0d3-4288-ac4f-bae8b9dcda8f",
      "99ac7fae-050b-4847-91f9-fb2e7d83ff72",
      "400ac069-425a-42dd-838f-083adef98f2b",
      "841d9884-aedd-48ad-ac5b-bc59109efcc9",
      "32460d47-dca9-4029-baa7-ad3c45740680",
      "94e03d6a-562a-4f7f-ba67-01a1ac41effa",
      "c1ffca92-311c-4f09-b41e-81f5961198e4",
    ],
    orientationIds: [],
    config: [
      {
        key: "groupBy",
        value: "category",
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Ideologie",
          en: "Ideologies",
        },
      },
      {
        key: "description",
        value: {
          pl: "Oś określa bliskość do ideologii. Dodatkowe osie opisują Twoje poglądy na węższych płaszczyznach niż osie główne (widoczne domyślnie). Ich zadaniem jest opisać Twoje poglądy w bardziej precyzyjny sposób.",
          en: "An axis shows how close you are to an ideology. The additional axes describe your views on narrower planes than the main axes (the ones shown by default). Their job is to describe your views more precisely.",
        },
      },
    ],
  },
  {
    id: "b9f37f04-1b35-4423-ba31-90d523a09664", // its identity card
    type: "archetype",
    position: 2,
    column: "end",
    orientationIds: [
      "f108a0b0-1ac7-4111-88cb-a4bbfe7f059b",
      "99681a0e-6851-4967-8fcc-cf77ac4717a5",
      "14fc7ded-e9c0-447c-aa18-380d7241be00",
      "5f733105-050f-4d65-8d1c-5f387212ea0b",
      "296019ab-8963-4590-896e-51426517d11b",
      "90e1762d-9e22-4f32-8130-e7828595ea1f",
      "6f1cb5a4-232a-41b5-a848-f2329406d12d",
      "59d45ff8-6e4c-47b8-895e-1846a2d0fe94",
      "322b9b00-b131-4d8b-9eb5-c38ba552dc93",
      "4cf08882-e9f9-4f5d-a27c-eac3f24e3a77",
      "8625fa1f-e39e-4183-8a37-5d78fa6c3c85",
      "4a1c3bef-42fc-49d2-b8c7-279a446aa9e3",
      "a6ef4109-7141-4b0b-9924-b87a700d90b5",
      "2e46f89d-913e-4d82-85a6-70a8c25902f5",
      "010a5a3d-0729-4315-b231-c9dd081d0d55",
    ],
    axisIds: [],
    config: [
      {
        key: "lowMatch",
        value: "named",
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Tożsamość",
          en: "Identity",
        },
      },
    ],
  },
  {
    id: "9ada868c-90a5-42e1-a12a-b1f4ecd3150b", // its compass
    type: "nolan_chart",
    position: 3,
    column: "end",
    axisIds: [
      "8bd5f826-1aed-409b-8a6e-da4a76189c03",
      "092ea01d-2d31-4ee2-ae30-deffa1c7c096",
    ],
    orientationIds: [],
    copies: [
      {
        key: "description",
        value: {
          pl: "Kompas dwuosiowy to forma prezentacji Twoich poglądów na wykresie dwuosiowym. Oś pozioma to poglądy gospodarcze (lewica-prawica), a pionowa to poglądy obyczajowe (lewica na dole, prawica na górze).",
          en: "The compass shows your views on two axes. The horizontal one is economic views (left to right), the vertical one is social views (left at the bottom, right at the top).",
        },
      },
      {
        key: "label.centre",
        value: {
          pl: "Centrowy",
          en: "Centrist",
        },
      },
      {
        key: "label.horizontalStartModerate",
        value: {
          pl: "Lewicowy gospodarczo",
          en: "Economically left-wing",
        },
      },
      {
        key: "label.horizontalStartExtreme",
        value: {
          pl: "Lewicowy gospodarczo",
          en: "Economically left-wing",
        },
      },
      {
        key: "label.horizontalEndModerate",
        value: {
          pl: "Prawicowy gospodarczo",
          en: "Economically right-wing",
        },
      },
      {
        key: "label.horizontalEndExtreme",
        value: {
          pl: "Prawicowy gospodarczo",
          en: "Economically right-wing",
        },
      },
      {
        key: "label.verticalStartModerate",
        value: {
          pl: "Lewicowy światopoglądowo",
          en: "Socially left-wing",
        },
      },
      {
        key: "label.verticalStartExtreme",
        value: {
          pl: "Lewicowy światopoglądowo",
          en: "Socially left-wing",
        },
      },
      {
        key: "label.verticalEndModerate",
        value: {
          pl: "Prawicowy światopoglądowo",
          en: "Socially right-wing",
        },
      },
      {
        key: "label.verticalEndExtreme",
        value: {
          pl: "Prawicowy światopoglądowo",
          en: "Socially right-wing",
        },
      },
      {
        key: "label.bottomLeftModerate",
        value: {
          pl: "Lewicowy",
          en: "Left-wing",
        },
      },
      {
        key: "label.bottomLeftExtreme",
        value: {
          pl: "Lewicowy",
          en: "Left-wing",
        },
      },
      {
        key: "label.topRightModerate",
        value: {
          pl: "Prawicowy",
          en: "Right-wing",
        },
      },
      {
        key: "label.topRightExtreme",
        value: {
          pl: "Prawicowy",
          en: "Right-wing",
        },
      },
      {
        key: "label.topLeftModerate",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.topLeftExtreme",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.bottomRightModerate",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.bottomRightExtreme",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
    ],
  },
  {
    id: "2c5ba77b-959e-421a-8079-edf2d948a01c", // its parties
    type: "horizontal_bar",
    position: 4,
    column: "end",
    orientationIds: [
      "a3356612-5554-4510-a867-71b03bc63980",
      "c00d6c51-7ab2-450d-b779-8a01ab269965",
      "fa5274b9-3b9f-4d54-a07f-fe96bb65b2a9",
      "cd7c4031-81a4-4a93-aa04-a66651f10b8a",
      "6a2f8e53-1573-4257-b0eb-1806e3fe137a",
      "2d2b6c42-a704-4276-b88a-53b8f712456d",
      "2cd6fdd2-4144-4eb9-873e-ef6316b8f9c2",
      "044d38fe-a589-4240-9f66-1ae728f757a4",
      "6a890e5e-7137-4e8c-a7ba-a140b639d71e",
      "09d0f391-236c-4de2-860a-d86b023214b3",
      "9d67d502-a832-489e-aa5d-af8ef69b72aa",
    ],
    axisIds: [],
    config: [
      {
        key: "selection",
        value: "linked_to_leader",
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Partie",
          en: "Parties",
        },
      },
      {
        key: "description",
        value: {
          pl: "Te partie zazwyczaj wybierają osoby o poglądach podobnych do Twoich. W quizie tożsamościowym nie dopasowujemy partii do Twoich wyników według odpowiedzi. Zamiast tego najpierw określamy najbliższą tożsamość, a później to, jak ta tożsamość prawdopodobnie zagłosowałaby w wyborach.",
          en: "These parties are usually chosen by people with views similar to yours. The identity quiz does not match parties to your answers. It first finds your closest identity, and then how that identity would probably vote.",
        },
      },
      {
        key: "label.empty",
        value: {
          pl: "Brak najbliższej partii",
          en: "No closest party",
        },
      },
    ],
  },
];
