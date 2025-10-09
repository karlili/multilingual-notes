import { z } from "zod";

export const NoteSummarySchema = z.object({
  id: z.string(),
  noteId: z.string(),
  summary: z.string(),
  createdAt: z.date(),
});

export type NoteSummary = z.infer<typeof NoteSummarySchema>;
