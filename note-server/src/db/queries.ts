"use server";

import { Note } from "../domain/Note";
import { eq, count } from "drizzle-orm";
import { NoteRepository } from "./schema";
import db from ".";

export const getNote = async (noteId: string): Promise<Note | undefined> => {
  const note = await db.query.NoteRepository.findFirst({
    where: eq(NoteRepository.id, noteId),
    columns: {
      id: true,
      title: true,
      content: true,
      languageCode: true,
      createdAt: true,
    },
  });

  if (!note) return undefined;
  return { ...note, content: note.content ?? "" };
};
