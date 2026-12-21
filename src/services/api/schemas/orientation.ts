import { z } from "zod";

import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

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
  imageF: text, // the feminine form of a gendered image; the masculine one is `logoUrl`
  kind: text, // the editor's kind of an orientation sent as IDEOLOGY before the API had its type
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
  logoUrl: packedTextSchema(packedImageResponseSchema),
  // A colour or a palette id; the id may come as a number.
  color: z.union([trimmedTextSchema, z.number()]).optional().catch(undefined),
  avatar: text, // the avatar string (an avatar or an icon), see constants/avatar/avatarRegistry
  description: packedTextSchema(packedDescriptionResponseSchema),
  explanation: text,
  // The fields of their own; a quiz published before has them packed in
  // `generalName` and `description` instead.
  longDescription: text,
  slogan: text,
  website: text,
  isHidden: mark,
  isOfficial: mark,
  linkedOrientations: z.array(z.unknown()).optional().catch(undefined),
  surveyId: text,
});

export type OrientationResponse = z.infer<typeof orientationResponseSchema>;
export type OrientationTypeResponse = z.infer<
  typeof orientationTypeResponseSchema
>;
