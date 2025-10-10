"use client";
import { searchNotes } from "@/actions/navigation";
import { Button } from "./ui/button";

export default function SearchForm({
  initialLanguageCode,
  initialTitle,
}: {
  initialLanguageCode?: string;
  initialTitle?: string;
}) {
  return (
    <form action={searchNotes} className="">
      <div className="flex flex-col gap-2 items-start">
        <h1 className="text-xl">Filters</h1>
        <div className="flex md:flex-col gap-2 items-center md:items-start">
          <select
            name="languageCode"
            defaultValue={initialLanguageCode ?? ""}
            className="border-2 border-gray-300 rounded-md p-2"
          >
            <option value=""> All languages</option>
            <option value="en"> English</option>
            <option value="es"> Spanish</option>
            <option value="fr"> French</option>
          </select>
          <input
            type="text"
            name="title"
            defaultValue={initialTitle ?? ""}
            className="border-2 border-gray-300 rounded-md p-2"
            placeholder="Search Title"
          />
        </div>
        <Button type="submit" variant="outline">
          Search
        </Button>
      </div>
    </form>
  );
}
