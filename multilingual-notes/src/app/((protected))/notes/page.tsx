
import { verifySession } from "@/actions/session";

import NotesList from "@/components/NotesList";
import { getNotesTitle } from "@/db/queries";

export default async function Notes() {
  const { isAuth, userId, userEmail } = await verifySession();

  const notes = await getNotesTitle(userId as string);

  return (
    <div className="p-5 flex flex-col gap-5">
      <h1 className="text-5xl">Dashboard</h1>
      <NotesList currentUser={userId} notes={notes} />
      
    </div>
  );
}
