"use server";
import { redirect, RedirectType } from "next/navigation";
import { SearchNote, SearchNoteSchema } from "@/domain/Note";

export async function navigate(url: string) {
  redirect(url, RedirectType.push);
}

export async function searchNotes(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const parsed = SearchNoteSchema.safeParse({
    languageCode: raw.languageCode ? (raw.languageCode as string) : undefined,
    title: (raw.title as string) || undefined,
  });
  const params: Record<string, string> = {};
  if (parsed.success) {
    if (parsed.data.languageCode)
      params.languageCode = parsed.data.languageCode;
    if (parsed.data.title) params.title = parsed.data.title;
  }
  const query = new URLSearchParams(params).toString();
  redirect(`/notes${query ? `?${query}` : ""}`);
}
