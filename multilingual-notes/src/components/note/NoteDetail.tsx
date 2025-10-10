"use client";
import { getSummary, getTranslation } from "@/actions/lexical";
import { deleteNote } from "@/db/queries";
import {
  startTransition,
  Suspense,
  useActionState,
  useEffect,
  useState,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  getLanguageName,
  supportedLanguageCodes,
} from "@/util/languageCodeMapping";

export default function ReadOnlyNote({ note }) {
  const router = useRouter();
  const [selectedLanguageCode, setSelectedLanguageCode] = useState<
    string | null
  >(null);
  const [pendingLanguageCode, setPendingLanguageCode] = useState<string | null>(
    null,
  );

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

  useEffect(() => {
    if (!isTranslationPending && pendingLanguageCode) {
      setSelectedLanguageCode(pendingLanguageCode);
      setPendingLanguageCode(null);
    }
  }, [isTranslationPending, pendingLanguageCode]);

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between bg-green-600">
        <div className="flex flex-col p-5">
          <h1 className="text-2xl">{note.title}</h1>
          <p>{getLanguageName(note.languageCode)}</p>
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
          disabled={isSummaryPending}
          variant="outline"
          onClick={() =>
            startTransition(() => handleSummarise({ action: "summarise" }))
          }
        >
          {isSummaryPending ? "Summarising..." : "Summarise Note"}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button disabled={isTranslationPending} variant="outline">
              {isTranslationPending
                ? `Translating to ${getLanguageName(pendingLanguageCode ?? selectedLanguageCode ?? "")}...`
                : selectedLanguageCode
                  ? `Translate to ${getLanguageName(selectedLanguageCode)}`
                  : "Translate Note"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {supportedLanguageCodes().map((code) => (
              <DropdownMenuItem
                key={code}
                onClick={() => {
                  setPendingLanguageCode(code);
                  startTransition(() => {
                    handleTranslation({ targetLanguageCode: code });
                  });
                }}
              >
                {getLanguageName(code)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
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
          Translated Text in{" "}
          {getLanguageName(translations.payload.targetLanguageCode)}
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
