"use client";
import { deleteNote } from "@/db/queries";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ReadOnlyNote({ note }) {
  const router = useRouter();
  const handleDelete = async (event) => {
    event.preventDefault();

    if (confirm("Are you sure you want to delete this note?")) {
      await deleteNote(note.id);
      router.push("/notes");
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between bg-green-900">
        <div className="flex flex-col p-5">
          <h1 className="text-2xl">{note.title}</h1>
          <p>{note.languageCode}</p>
        </div>
        <div className="flex gap-5 p-5">
          <Link href={`/notes/${note.id}/edit`}>Edit</Link>
          <Link href={`/notes/${note.id}/delete`} onClick={handleDelete}>
            Delete
          </Link>
        </div>
      </div>

      <div className="flex flex-col p-5 gap-5 border-4 border-green-900">
        <div className="break-words whitespace-pre-wrap">
          <p className="">{note.content}</p>
        </div>
        <p className="text-sm text-slate-500">
          Created At {note?.createdAt.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
