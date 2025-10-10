import { z } from "zod";

export const NoteTranslationSchema = z.object({
  id: z.string().optional(),
  noteId: z.string(),
  targetLanguage: z.string(),
  translatedText: z.string(),
  createdAt: z.date(),
});

export type NoteTranslation = z.infer<typeof NoteTranslationSchema>;
