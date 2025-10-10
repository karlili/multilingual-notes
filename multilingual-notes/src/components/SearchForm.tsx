"use client";
import { searchNotes } from "@/actions/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  getLanguageName,
  supportedLanguageCodes,
} from "@/util/languageCodeMapping";

export default function SearchForm({
  initialLanguageCode,
  initialTitle,
}: {
  initialLanguageCode?: string;
  initialTitle?: string;
}) {
  const [languageCode, setLanguageCode] = useState(initialLanguageCode ?? "");
  return (
    <form action={searchNotes} className="">
      <div className="flex flex-col gap-2 items-start">
        <h1 className="text-xl">Filters</h1>
        <div className="flex md:flex-col gap-2 items-center md:items-start">
          <input type="hidden" name="languageCode" value={languageCode} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {languageCode ? getLanguageName(languageCode) : "All languages"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setLanguageCode("")}>
                All languages
              </DropdownMenuItem>
              {supportedLanguageCodes().map((code) => (
                <DropdownMenuItem
                  key={code}
                  onClick={() => setLanguageCode(code)}
                >
                  {getLanguageName(code)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Input
            type="text"
            name="title"
            defaultValue={initialTitle ?? ""}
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
