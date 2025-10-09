"use server";

import { revalidatePath } from "next/cache";

const ENDPOINT = process.env.BACKEND_ENDPOINT;
export const getSummary = async (noteId: string) => {
  const response = await fetch(`${ENDPOINT}/api/summarise`, {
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
  const response = await fetch(`${ENDPOINT}/api/translate`, {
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
