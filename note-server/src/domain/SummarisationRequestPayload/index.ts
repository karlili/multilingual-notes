import { z } from "zod";

export const SummarisationRequestPayloadSchema = z.object({
  noteId: z.string().nonempty(),
});

export type SummarisationRequestPayload = z.infer<
  typeof SummarisationRequestPayloadSchema
>;
