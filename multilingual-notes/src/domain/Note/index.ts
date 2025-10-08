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
