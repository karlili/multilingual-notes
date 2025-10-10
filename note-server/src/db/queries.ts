"use server";

import { Note } from "../domain/Note";
import { and, eq } from "drizzle-orm";
import {
  NoteRepository,
  NoteSummaryRepository,
  NoteTranslationRepository,
} from "./schema";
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

export const saveTranslation = async (
  noteId: string,
  targetLanguageCode: string,
  translation: string,
) => {
  const existing = await db.query.NoteTranslationRepository.findFirst({
    where: and(
      eq(NoteTranslationRepository.noteId, noteId),
      eq(NoteTranslationRepository.targetLanguageCode, targetLanguageCode),
    ),
    columns: { id: true },
  });

  if (existing) {
    const [updated] = await db
      .update(NoteTranslationRepository)
      .set({ translatedText: translation })
      .where(eq(NoteTranslationRepository.id, existing.id))
      .returning({ id: NoteTranslationRepository.id });
    return updated;
  } else {
    const [inserted] = await db
      .insert(NoteTranslationRepository)
      .values({ noteId, targetLanguageCode, translatedText: translation })
      .returning({ id: NoteTranslationRepository.id });
    return inserted;
  }
};

export const getTranslation = async (
  noteId: string,
  targetLanguageCode: string,
) => {
  const translation = await db.query.NoteTranslationRepository.findFirst({
    where: and(
      eq(NoteTranslationRepository.noteId, noteId),
      eq(NoteTranslationRepository.targetLanguageCode, targetLanguageCode),
    ),
    columns: {
      id: true,
      noteId: true,
      targetLanguageCode: true,
      translatedText: true,
      createdAt: true,
    },
  });

  return translation ?? undefined;
};

export const saveSummary = async (noteId: string, summary: string) => {
  const existing = await db.query.NoteSummaryRepository.findFirst({
    where: eq(NoteSummaryRepository.noteId, noteId),
    columns: { id: true },
  });

  if (existing) {
    const [updated] = await db
      .update(NoteSummaryRepository)
      .set({ summary })
      .where(eq(NoteSummaryRepository.id, existing.id))
      .returning({ id: NoteSummaryRepository.id });
    return updated;
  } else {
    const [inserted] = await db
      .insert(NoteSummaryRepository)
      .values({ noteId, summary })
      .returning({ id: NoteSummaryRepository.id });
    return inserted;
  }
};

export const getSummaryRecord = async (noteId: string) => {
  const summary = await db.query.NoteSummaryRepository.findFirst({
    where: eq(NoteSummaryRepository.noteId, noteId),
    columns: {
      id: true,
      noteId: true,
      summary: true,
      createdAt: true,
    },
  });

  return summary ?? undefined;
};
