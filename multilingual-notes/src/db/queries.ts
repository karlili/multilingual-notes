"use server";

import { User, VerifiedUser } from "@/domain/User";
import { Note } from "@/domain/Note";
import { eq } from "drizzle-orm";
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

export const getNotesTitle = async (userId: string) => {
  const notes = await db.query.NoteRepository.findMany({
    where: eq(NoteRepository.userId, userId),
    columns: {
      id: true,
      title: true,
      userId: true,
      createdAt: true,
    },
    orderBy: (NoteRepository, { asc }) => [asc(NoteRepository.createdAt)],
  });

  return notes;
};

export const getNote = async (noteId: string) => {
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

  return note;
};

export const addNote = async (note: Note) => {
  try {
    const newNote = await db
      .insert(NoteRepository)
      .values(note)
      .returning({ id: NoteRepository.id, title: NoteRepository.title });

    return newNote;
  } catch (error) {
    console.log("Failed to saving note");
    throw error;
  }
};
