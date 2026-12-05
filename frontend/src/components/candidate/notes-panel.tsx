"use client";

import { useState, type FormEvent } from "react";
import { ApiRequestError } from "@/services/api-client";
import { CandidateSection } from "@/components/candidate/candidate-section";
import { NoteItem } from "@/components/candidate/note-item";
import { Button } from "@/components/ui/button";
import {
  useApplicationNotes,
  useCreateApplicationNote,
} from "@/hooks/use-application-notes";

const MAX_NOTE_LENGTH = 5000;

export function NotesPanel({ applicationId }: { applicationId: number }) {
  const notesQuery = useApplicationNotes(applicationId);
  const createNote = useCreateApplicationNote(applicationId);
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string>();
  const [submissionError, setSubmissionError] = useState<string>();
  const [successMessage, setSuccessMessage] = useState<string>();
  const notes = notesQuery.data;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedContent = content.trim();

    if (!trimmedContent) {
      setValidationError("Enter a note before adding it.");
      setSuccessMessage(undefined);
      return;
    }
    if (trimmedContent.length > MAX_NOTE_LENGTH) {
      setValidationError(
        `Notes must be ${MAX_NOTE_LENGTH.toLocaleString("en")} characters or fewer.`,
      );
      return;
    }

    setValidationError(undefined);
    setSubmissionError(undefined);
    setSuccessMessage(undefined);

    try {
      await createNote.mutateAsync({ content: trimmedContent });
      setContent("");
      setSuccessMessage("Note added.");
    } catch (error: unknown) {
      setSubmissionError(
        error instanceof ApiRequestError
          ? error.message
          : "The note could not be saved. Please try again.",
      );
    }
  }

  function handleContentChange(value: string) {
    setContent(value);
    setValidationError(undefined);
    setSubmissionError(undefined);
    setSuccessMessage(undefined);
    createNote.reset();
  }

  return (
    <CandidateSection title="Internal notes">
      <form className="space-y-3" onSubmit={handleSubmit} noValidate>
        <label
          htmlFor="candidate-note"
          className="block text-xs font-medium text-slate-600"
        >
          Add a private note for the hiring team
        </label>
        <textarea
          id="candidate-note"
          value={content}
          onChange={(event) => handleContentChange(event.target.value)}
          maxLength={MAX_NOTE_LENGTH}
          rows={4}
          disabled={createNote.isPending}
          aria-invalid={Boolean(validationError)}
          aria-describedby={
            validationError
              ? "candidate-note-help candidate-note-error"
              : "candidate-note-help"
          }
          className="w-full resize-y rounded-md border border-input bg-white px-3 py-2 text-sm leading-5 text-slate-800 outline-none placeholder:text-slate-500 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-invalid:ring-2 aria-invalid:ring-destructive disabled:cursor-not-allowed disabled:bg-slate-50"
          placeholder="Write a note..."
        />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p id="candidate-note-help" className="text-xs text-slate-500">
              {content.length.toLocaleString("en")} /{" "}
              {MAX_NOTE_LENGTH.toLocaleString("en")} characters
            </p>
            {validationError && (
              <p
                id="candidate-note-error"
                role="alert"
                className="mt-1 text-xs text-rose-700"
              >
                {validationError}
              </p>
            )}
            {submissionError && (
              <p role="alert" className="mt-1 text-xs text-rose-700">
                {submissionError}
              </p>
            )}
            {successMessage && (
              <p role="status" className="mt-1 text-xs text-emerald-700">
                {successMessage}
              </p>
            )}
          </div>
          <Button
            type="submit"
            size="sm"
            disabled={createNote.isPending}
          >
            {createNote.isPending ? "Adding..." : "Add note"}
          </Button>
        </div>
      </form>

      <div className="mt-5 border-t border-border pt-4">
        {notesQuery.isPending && !notes && (
          <div role="status" className="space-y-3" aria-label="Loading notes">
            <div className="h-16 animate-pulse rounded-md bg-slate-100" />
            <div className="h-16 animate-pulse rounded-md bg-slate-100" />
          </div>
        )}

        {notesQuery.isError && !notes && (
          <div className="flex flex-col items-start gap-2">
            <p role="alert" className="text-sm text-rose-700">
              Internal notes could not be loaded.
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                void notesQuery.refetch();
              }}
            >
              Retry
            </Button>
          </div>
        )}

        {notesQuery.isError && notes && (
          <p role="status" className="mb-3 text-xs text-amber-800">
            The latest notes refresh failed. Showing the notes already loaded.
          </p>
        )}

        {notes && notes.length === 0 && (
          <p className="text-sm text-slate-500">
            No internal notes have been added yet.
          </p>
        )}

        {notes && notes.length > 0 && (
          <ul aria-label="Internal notes" className="space-y-3">
            {notes.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        )}
      </div>
    </CandidateSection>
  );
}
