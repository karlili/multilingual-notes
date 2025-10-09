"use server";
import NoteDetail from "@/app/((protected))/notes/[note_id]/page";
import { revalidatePath } from "next/cache";

export const getSummary = async (noteId: string) => {
  const response = await fetch("http://localhost:3001/api/summarise", {
    method: "POST",
    body: JSON.stringify({
      noteId: noteId,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  const result = await response.json();
  revalidatePath(`/notes/${noteId}`);
  return result;
};

export const getTranslation = async (
  noteId: string,
  targetLanguageCode: string,
) => {
  console.log(noteId, targetLanguageCode);
  const response = await fetch("http://localhost:3001/api/translate", {
    method: "POST",
    body: JSON.stringify({
      noteId: noteId,
      targetLanguageCode: targetLanguageCode,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  const result = await response.json();
  revalidatePath(`/notes/${noteId}`);
  return result;
};
