"use client";
import { getSummary, getTranslation } from "@/actions/lexical";
import { deleteNote } from "@/db/queries";
import { startTransition, Suspense, useActionState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

export default function ReadOnlyNote({ note }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this note?")) {
      await deleteNote(note.id);
      router.push("/notes");
    }
  };

  const [summarisation, handleSummarise, isSummaryPending] = useActionState(
    async (prevState, formData) => {
      if (formData.action === "close") return null;
      return await getSummary(note.id);
    },
    null,
  );

  const [translations, handleTranslation, isTranslationPending] =
    useActionState(async (prevState, formData) => {
      const { targetLanguageCode, action } = formData;
      if (action === "close") return null;
      return await getTranslation(note.id, targetLanguageCode);
    }, null);

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between bg-green-600">
        <div className="flex flex-col p-5">
          <h1 className="text-2xl">{note.title}</h1>
          <p>{note.languageCode}</p>
        </div>
        <div className="flex gap-5 p-5">
          <Link href={`/notes/${note.id}/edit`}>Edit</Link>
          <button type="submit" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      <div className="flex items-start p-5 gap-5 border-l-4 border-r-4 border-green-600">
        <Button
          variant="outline"
          onClick={() =>
            startTransition(() => handleSummarise({ action: "summarise" }))
          }
        >
          {isSummaryPending ? "Summarising..." : "Summarise Note"}
        </Button>

        <Button
          variant="outline"
          onClick={() =>
            startTransition(() =>
              handleTranslation({ targetLanguageCode: "de" }),
            )
          }
        >
          {isTranslationPending ? "Translating..." : "Translate Note"}
        </Button>
      </div>

      <div className="flex flex-col p-5 gap-5 border-l-4 border-r-4 border-b-4 border-green-600">
        <Suspense>
          {summarisation && (
            <SummarisationContent
              summarisation={summarisation}
              handleAction={handleSummarise}
            />
          )}
        </Suspense>
        <div className="flex flex-col md:flex-row gap-10 ">
          <div className="md:flex-1 break-words overflow-wrap-anywhere">
            {translations && (
              <h1 className="text-xl font-bold mb-2">Original Text</h1>
            )}
            <p className="break-all">{note.content}</p>
          </div>
          <Suspense>
            {translations && (
              <TranslationContent
                translations={translations}
                handleAction={handleTranslation}
              />
            )}
          </Suspense>
        </div>
        <p className="mt-2 font-thin text-xs">
          Created At {note?.createdAt.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
const SummarisationContent = ({ summarisation, handleAction }) => {
  return (
    <div className="break-words whitespace-pre-wrap bg-slate-100 p-4">
      <div className="flex place-content-between">
        <h1 className="text-xl font-bold mb-2">Summarisation</h1>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            startTransition(() => handleAction({ action: "close" }))
          }
        >
          X
        </Button>
      </div>
      <p className="">{summarisation.payload.summary}</p>
      <p className="mt-2 font-thin text-xs">
        Summarisation generated at{" "}
        {summarisation.payload.generatedAt.toLocaleString()}
      </p>
    </div>
  );
};
const TranslationContent = ({ translations, handleAction }) => {
  return (
    <div className="md:flex-1 break-words overflow-wrap-anywhere">
      <div className="flex place-content-between">
        <h1 className="text-xl font-bold mb-2">
          Translated Text in {translations.payload.targetLanguageCode}
        </h1>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            startTransition(() => handleAction({ action: "close" }))
          }
        >
          X
        </Button>
      </div>

      <p className="break-all">{translations.payload.translatedText}</p>
      <p className="mt-2 font-thin text-xs">
        Translation generated at{" "}
        {translations.payload.generatedAt.toLocaleString()}{" "}
      </p>
    </div>
  );
};
