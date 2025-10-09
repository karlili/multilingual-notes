import ReadOnlyNote from "@/components/note/NoteDetail";
import { getNote } from "@/db/queries";
import { Note } from "@/domain/Note";
import { Suspense } from "react";

type NoteDetailProps = {
  params: { note_id?: string };
};

export default async function NoteDetail({ params }: NoteDetailProps) {
  const { note_id } = await params;
  if (!note_id) return <p>No Note Found</p>;

  const fullNote: Note = await getNote(note_id);

  if (!fullNote) <p>No Note Found</p>;

  return (
    <Suspense>
      <ReadOnlyNote note={fullNote} />
    </Suspense>
  );
}
