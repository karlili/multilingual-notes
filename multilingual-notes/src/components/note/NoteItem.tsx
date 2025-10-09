"use client";

import { Note } from "@/domain/Note";
import Link from "next/link";

type NotesListProps = {
  note: Note;
};

export default function NoteItem({ note }: NotesListProps) {
  return (
    <Link
      key={note.id}
      href={`/notes/${note.id}`}
      className=" hover:bg-green-200"
    >
      <div className="flex flex-col items-start justify-center place-content-between p-5">
        <p className="text-2xl font-thin">{note.title}</p>
        <p className="text-xs ">{note.createdAt!.toLocaleString()}</p>
      </div>
    </Link>
  );
}
