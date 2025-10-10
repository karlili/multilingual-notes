import { verifySession } from "@/actions/session";
import NoteEditForm from "@/components/note/EditForm";
import { getNote } from "@/db/queries";
import { Note } from "@/domain/Note";
import { redirect } from "next/navigation";

type NoteDetailProps = {
  params: { note_id?: string };
};

export default async function EditNotePage({ params }: NoteDetailProps) {
  const { note_id } = await params;
  if (!note_id) return <p>No Note Found</p>;

  const { isAuth, userId, userEmail } = await verifySession();

  const fullNote: Note = await getNote(userId, note_id);
  if (!fullNote) redirect("/notes");

  return <NoteEditForm note={fullNote} />;
}
