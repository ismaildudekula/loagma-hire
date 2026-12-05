import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationNote } from "@/types/application";

export function NoteItem({ note }: { note: ApplicationNote }) {
  return (
    <li className="rounded-md border border-border bg-background/70 p-4">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3">
        <p className="text-sm font-semibold text-slate-800">
          {note.createdBy.name}
        </p>
        <LocalDate
          value={note.createdAt}
          includeTime
          className="text-xs text-slate-500"
        />
      </div>
      <p className="mt-2.5 break-words whitespace-pre-wrap text-sm leading-6 text-slate-700">
        {note.content}
      </p>
    </li>
  );
}
