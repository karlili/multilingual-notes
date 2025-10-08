import { getNote } from "@/db/queries";
import { Note } from "@/domain/Note";
import Link from "next/link";

type NoteDetailProps = {
  params: { note_id?: string };
};

export default async function NoteDetail({ params }: NoteDetailProps) {
  const { note_id } = await params;
  if (!note_id) return <p>No Note Found</p>;

  const fullNote: Note = await getNote(note_id);

  if (!fullNote) <p>No Note Found</p>;

  return (
    <div>
      <p>{fullNote.title}</p>
      <p>{fullNote.content}</p>
      <p>{fullNote.languageCode}</p>
      <p>{fullNote?.createdAt.toLocaleString()}</p>

      <Link href="/notes">All Notes</Link>
    </div>
  );
}
