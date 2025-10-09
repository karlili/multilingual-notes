import { Note } from "@/domain/Note";
import Link from "next/link";

type NotesListProps = {
  note: Note;
};

export default function NoteItem({ note }: NotesListProps) {
  return (
    <Link key={note.id} href={`/notes/${note.id}`}>
      <div className="hover:bg-green-800 p-2">
        <p>{note.title}</p>
        <p className="text-xs text-slate-400">
          {note.createdAt!.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}
