import { z } from "zod";

export const NoteSchema = z.object({
  id: z.string().optional(),
  languageCode: z.string().trim(),
  title: z
    .string()
    .nonempty({ message: "Title is required" })
    .max(255, { message: "Title too long" })
    .trim(),
  content: z.string().nonempty({ message: "Write something to save" }),
  userId: z.string().optional(),
  createdAt: z.date().optional(),
});

export type Note = z.infer<typeof NoteSchema>;

export const SearchNoteSchema = z.object({
  languageCode: z.string().trim().optional(),
  title: z.string().max(255, { message: "Title too long" }).trim().optional(),
});

export type SearchNote = z.infer<typeof SearchNoteSchema>;
