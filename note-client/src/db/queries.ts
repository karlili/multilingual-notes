"use server";

import { User, VerifiedUser } from "@/domain/User";
import { Note, SearchNote } from "@/domain/Note";
import { and, count, eq, ilike } from "drizzle-orm";
import { NoteRepository, UserRepository } from "./schema";
import db from ".";

export const getUser = async (
  email: string,
  includePassword: boolean = false,
) => {
  try {
    const data = await db.query.UserRepository.findFirst({
      where: eq(UserRepository.email, email),
      columns: {
        id: true,
        email: true,
        password: includePassword,
      },
    });

    const user = data as VerifiedUser;

    return user;
  } catch (error) {
    console.log("Failed to fetch user");
    return null;
  }
};

export const insertUser = async (user: User) => {
  try {
    const newUser = await db
      .insert(UserRepository)
      .values(user)
      .returning({ id: UserRepository.id, email: UserRepository.email });
    return newUser;
  } catch (error) {
    console.log("Failed to insert user");
    throw error;
  }
};

export const getNotesTitle = async (
  userId: string,
  searchParam?: SearchNote,
  page: number = 1,
  pageSize: number = 10,
) => {
  const offset = (page - 1) * pageSize;

  // Build composite filters with a user to start with
  const filters = [eq(NoteRepository.userId, userId)];
  if (searchParam?.languageCode) {
    filters.push(eq(NoteRepository.languageCode, searchParam.languageCode));
  }
  if (searchParam?.title) {
    filters.push(ilike(NoteRepository.title, `%${searchParam.title}%`));
  }

  // Get paginated notes
  const notes = await db.query.NoteRepository.findMany({
    where: and(...filters),
    columns: {
      id: true,
      title: true,
      userId: true,
      createdAt: true,
    },
    orderBy: (NoteRepository, { desc }) => [desc(NoteRepository.createdAt)],
    limit: pageSize,
    offset: offset,
  });

  // Get total count for pagination metadata
  const [{ value: totalCount }] = await db
    .select({ value: count() })
    .from(NoteRepository)
    .where(and(...filters));

  const totalPages = Math.ceil(totalCount / pageSize);

  return {
    notes,
    pagination: {
      page,
      pageSize,
      totalCount,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

export const getNote = async (
  userId: string,
  noteId: string,
): Promise<Note> => {
  const filters = [
    eq(NoteRepository.userId, userId),
    eq(NoteRepository.id, noteId),
  ];
  const note = await db.query.NoteRepository.findFirst({
    where: and(...filters),
    columns: {
      id: true,
      title: true,
      content: true,
      languageCode: true,
      createdAt: true,
    },
  });

  return note;
};

export const addNote = async (note: Note): Promise<Partial<Note>> => {
  console.log("addNote", note);
  try {
    const newNote = await db
      .insert(NoteRepository)
      .values(note)
      .returning({ id: NoteRepository.id, title: NoteRepository.title });

    return newNote;
  } catch (error) {
    console.log("Failed to adding note");
    throw error;
  }
};

export const saveNote = async (note: Note): Promise<Partial<Note>> => {
  try {
    const updatedNote = await db
      .update(NoteRepository)
      .set({ ...note })
      .where(eq(NoteRepository.id, note.id))
      .returning({ id: NoteRepository.id, title: NoteRepository.title });

    return updatedNote;
  } catch (error) {
    console.log("Failed to saving note");
    throw error;
  }
};

export const deleteNote = async (noteId: string): Promise<boolean> => {
  try {
    const deleteNote = await db
      .delete(NoteRepository)
      .where(eq(NoteRepository.id, noteId));

    return true;
  } catch (error) {
    console.log("Failed to deleting note");
    throw error;
  }
};
