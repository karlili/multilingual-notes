import { verifySession } from "@/actions/session";
import NewNoteForm from "@/components/note/NewForm";
import NoteItem from "@/components/note/NoteItem";

import { getNotesTitle } from "@/db/queries";
import Link from "next/link";

export default async function Notes({ params, searchParams }) {
  const {} = await searchParams;

  const { userId } = await verifySession();

  const { notes, pagination } = await getNotesTitle(userId);

  return (
    <div className="flex flex-col md:flex-row border-2 border-slate-500 rounded-xl p-5 gap-5">
      <div className="w-[300px] flex flex-col gap-5  m-2">
        <div className="flex flex-col gap-5 items-start">
          <h2 className="text-2xl">All Notes</h2>

          <Link href="/notes/new">Create new Notes</Link>

          {/* <SearchForm onSearch={()=> null} /> */}
        </div>
      </div>

      {(!notes || notes.length === 0) && (
        <NewNoteForm currentUser={currentUser} />
      )}

      <div className="flex-1 flex flex-col divide-y divide-slate-500 gap-2">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}

        <div className="flex gap-2">
          {pagination.hasPreviousPage && <p>Back</p>}
          <p>
            Page {pagination.page} of {pagination.totalPages}
          </p>
          {pagination.hasNextPage && <p>Next</p>}
        </div>
      </div>
    </div>
  );
}
