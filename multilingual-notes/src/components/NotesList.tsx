"use client";

import { Note } from "@/domain/Note";

import { useRouter } from "next/navigation";
import NoteForm from "./NoteForm";

type NotesListProps = {
  currentUser: string;
  notes: Note[];
  handlePagination?: (page: number) => void;
};

export default function NotesList({
  currentUser,
  notes,
  handlePagination,
}: NotesListProps) {
  const router = useRouter();
  const selectNode = (note) => {
    router.push(`/notes/${note.id}`);
  };
  return (
    <div className="flex border-2 border-slate-500 rounded-xl p-5 gap-5">
      <div className="w-[300px] flex flex-col gap-5  m-2">
        <div className="flex flex-col gap-5 items-start">
          <h2 className="text-2xl">All Notes</h2>

          <button className="p-2 border-2 rounded-xl border-slate-500">
            + Create New Notes
          </button>

          <SearchBar />
        </div>
      </div>

      {(!notes || notes.length === 0) && <NoteForm currentUser={currentUser} />}

      <div className="flex-1 flex flex-col divide-y divide-slate-500">
        {notes.map((note) => (
          <div
            className="hover:bg-green-800 p-2"
            key={note.id}
            onClick={() => selectNode(note)}
          >
            <p>{note.title}</p>
            <p className="text-xs text-slate-400">
              {/* {note.createdAt!.toLocaleString()} */}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const SearchBar = () => {
  return (
    <div className="flex gap-2 items-center">
      <select className="border-2 border-gray-300 rounded-md p-2">
        <option value="en"> English</option>
        <option value="es"> Spanish</option>
        <option value="fr"> French</option>
      </select>
      <input
        type="text"
        className="border-2 border-gray-300 rounded-md p-2"
        placeholder="Search Title"
      ></input>
    </div>
  );
};
