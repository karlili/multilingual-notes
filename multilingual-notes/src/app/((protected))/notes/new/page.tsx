import { verifySession } from "@/actions/session";
import NewNoteForm from "@/components/note/NewForm";

export default async function NewNotePage({}) {
  const { userId } = await verifySession();

  return <NewNoteForm currentUser={userId!} />;
}
