import { verifySession } from "@/actions/session";
import NewNoteForm from "@/components/note/NewForm";
import NoteItem from "@/components/note/NoteItem";
import SearchForm from "@/components/SearchForm";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { getNotesTitle } from "@/db/queries";
import Link from "next/link";
import { Suspense } from "react";

export default async function Notes({
  searchParams,
}: {
  searchParams?: { page?: string; languageCode?: string; title?: string };
}) {
  const { userId } = await verifySession();

  const { page, languageCode, title } = await searchParams;

  const currentPage = Number(page ?? "1") || 1;

  const { notes, pagination } = await getNotesTitle(
    userId!,
    languageCode || title ? { languageCode, title } : undefined,
    currentPage,
  );

  return (
    <div className="flex flex-col md:flex-row border-2 border-slate-500 rounded-xl p-5 gap-5">
      <div className="w-[300px] flex flex-col gap-5  m-2">
        <div className="flex flex-col gap-5 items-start">
          <h2 className="text-2xl">All Notes</h2>
          <p className="-mt-4 font-light text-sm">
            Showing {pagination.totalCount} Notes in total, <br />
            with {pagination.pageSize} notes per page
          </p>
          <Link href="/notes/new">Create new Notes</Link>

          <SearchForm
            key={`${languageCode ?? ""}-${title ?? ""}`}
            initialLanguageCode={languageCode}
            initialTitle={title}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-2">
        {(!notes || notes.length === 0) && (
          <NewNoteForm currentUser={userId!} />
        )}

        <Suspense>
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} />
          ))}

          {notes && notes.length > 0 && (
            <div className="flex flex-col gap-2 items-start">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href={`/notes?page=${Math.max(1, pagination.page - 1)}${languageCode ? `&languageCode=${languageCode}` : ""}${title ? `&title=${encodeURIComponent(title)}` : ""}`}
                      aria-disabled={!pagination.hasPreviousPage}
                      className={
                        !pagination.hasPreviousPage
                          ? "pointer-events-none opacity-50"
                          : ""
                      }
                    />
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationLink
                      isActive
                      href={`/notes?page=${pagination.page}${languageCode ? `&languageCode=${languageCode}` : ""}${title ? `&title=${encodeURIComponent(title)}` : ""}`}
                    >
                      {pagination.page}
                    </PaginationLink>
                  </PaginationItem>

                  {pagination.hasNextPage && (
                    <PaginationItem>
                      <PaginationLink
                        href={`/notes?page=${pagination.page + 1}${languageCode ? `&languageCode=${languageCode}` : ""}${title ? `&title=${encodeURIComponent(title)}` : ""}`}
                      >
                        {pagination.page + 1}
                      </PaginationLink>
                    </PaginationItem>
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href={`/notes?page=${Math.min(pagination.totalPages, pagination.page + 1)}${languageCode ? `&languageCode=${languageCode}` : ""}${title ? `&title=${encodeURIComponent(title)}` : ""}`}
                      aria-disabled={!pagination.hasNextPage}
                      className={
                        !pagination.hasNextPage
                          ? "pointer-events-none opacity-50"
                          : ""
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
