import { z } from "zod";

import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

import { editorKeysResponseShape } from "./editorKeys";
import { packedTextSchema } from "./packedText";

const text = trimmedTextSchema.optional().catch(undefined);
const mark = z.boolean().optional().catch(undefined);

export const orientationTypeResponseSchema = z.enum([
  "IDEOLOGY",
  "PARTY",
  "IDENTITY",
  "COMPASS",
  "PERSON",
  "VALUE",
  "STYLE",
  "PLACE",
  "OTHER",
]);

const packedNameResponseSchema = z.object({
  name: text,
  m: text,
  f: text,
  slogan: text,
  websiteUrl: text,
  isOfficial: mark,
  isHidden: mark,
  kind: text, // the editor's kind of an orientation the API had no type for
});

const packedImageResponseSchema = z.object({
  m: text,
  f: text,
});

const packedDescriptionResponseSchema = z.object({
  short: text,
  shortDescription: text,
  long: text,
  longDescription: text,
});

export const orientationResponseSchema = z.object({
  id: z.string().min(1),
  type: orientationTypeResponseSchema.optional().catch(undefined),
  generalName: packedTextSchema(packedNameResponseSchema),
  // An address; before the API had `icon` and the editor's lists, also an
  // icon id or the two forms of an image packed as JSON.
  logoUrl: packedTextSchema(packedImageResponseSchema),
  icon: text, // an icon id of the app's set
  // A colour or a palette id; the id may come as a number.
  color: z.union([trimmedTextSchema, z.number()]).optional().catch(undefined),
  avatar: text, // the avatar string, see constants/avatar/avatarRegistry
  description: packedTextSchema(packedDescriptionResponseSchema),
  explanation: text,
  linkedOrientations: z.array(z.unknown()).optional().catch(undefined),
  surveyId: text,
  ...editorKeysResponseShape,
});

export type OrientationResponse = z.infer<typeof orientationResponseSchema>;
export type OrientationTypeResponse = z.infer<
  typeof orientationTypeResponseSchema
>;
