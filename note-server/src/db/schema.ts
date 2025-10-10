import { relations } from "drizzle-orm";
import { varchar, uuid, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const UserRepository = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
});

export const usersRelations = relations(UserRepository, ({ many }) => ({
  notes: many(NoteRepository),
}));

export const NoteRepository = pgTable("notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  languageCode: varchar("languageCode", { length: 3 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content"),
  userId: uuid("userId")
    .notNull()
    .references(() => UserRepository.id),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});

export const notesRelations = relations(NoteRepository, ({ one }) => ({
  note: one(UserRepository, {
    fields: [NoteRepository.userId],
    references: [UserRepository.id],
  }),
}));

export const NoteSummaryRepository = pgTable("notes-summary", {
  id: uuid("id").defaultRandom().primaryKey(),
  noteId: uuid("noteId")
    .notNull()
    .references(() => NoteRepository.id),
  summary: text("summary"),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});

export const NoteTranslationRepository = pgTable("notes-translation", {
  id: uuid("id").defaultRandom().primaryKey(),
  noteId: uuid("noteId")
    .notNull()
    .references(() => NoteRepository.id),
  targetLanguageCode: varchar("targetLanguageCode", { length: 3 }).notNull(),
  translatedText: text("translatedText"),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});
