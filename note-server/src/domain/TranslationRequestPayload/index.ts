import { z } from "zod";

export const TranslatonRequestPayloadSchema = z.object({
  noteId: z.string().nonempty(),
  targetLanguageCode: z.string().nonempty(),
});

export type TransaltionRequestPayload = z.infer<
  typeof TranslatonRequestPayloadSchema
>;
