"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StageBadge } from "@/components/applications/stage-badge";
import {
  getCandidateInitials,
} from "@/components/applications/application-formatters";
import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationListItem } from "@/types/application";

export function ApplicationTable({
  applications,
}: {
  applications: ApplicationListItem[];
}) {
  const router = useRouter();

  return (
    <div className="hidden overflow-hidden rounded-lg border border-border bg-white md:block">
      <table className="w-full table-fixed text-left">
        <caption className="sr-only">Candidate applications</caption>
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[20%]" />
          <col className="hidden w-[13%] lg:table-column" />
          <col className="hidden w-[14%] lg:table-column" />
          <col className="w-[18%]" />
          <col className="w-[14%]" />
          <col className="w-10" />
        </colgroup>
        <thead className="bg-muted/70">
          <tr className="border-b border-border">
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-5"
            >
              Candidate
            </th>
            <th
              scope="col"
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Position
            </th>
            <th
              scope="col"
              className="hidden px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 lg:table-cell"
            >
              Experience
            </th>
            <th
              scope="col"
              className="hidden px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 lg:table-cell"
            >
              Location
            </th>
            <th
              scope="col"
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Current stage
            </th>
            <th
              scope="col"
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Applied
            </th>
            <th scope="col">
              <span className="sr-only">View application</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {applications.map((application) => {
            const href = `/applications/${application.id}`;

            return (
              <tr
                key={application.id}
                tabIndex={0}
                aria-label={`View application for ${application.fullName}`}
                onClick={(event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest("a, button")
                  ) {
                    return;
                  }
                  router.push(href);
                }}
                onKeyDown={(event) => {
                  if (
                    event.target === event.currentTarget &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    router.push(href);
                  }
                }}
                className="cursor-pointer outline-none transition-colors hover:bg-muted/70 focus-visible:bg-brand-soft focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <td className="px-4 py-3.5 sm:px-5">
                  <Link
                    href={href}
                    aria-label={`View application for ${application.fullName}`}
                    className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Avatar className="bg-brand-soft">
                      <AvatarFallback className="bg-brand-soft text-xs font-semibold text-primary">
                        {getCandidateInitials(application.fullName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-slate-900">
                        {application.fullName}
                      </span>
                      <span className="block truncate text-xs text-slate-500">
                        {application.email}
                      </span>
                    </span>
                  </Link>
                </td>
                <td className="truncate px-3 py-3.5 text-sm text-slate-700">
                  {application.job.title}
                </td>
                <td className="hidden truncate px-3 py-3.5 text-sm text-slate-600 lg:table-cell">
                  {application.yearsExperience}
                </td>
                <td className="hidden truncate px-3 py-3.5 text-sm text-slate-600 lg:table-cell">
                  {application.currentCity}
                </td>
                <td className="px-3 py-3.5">
                  <StageBadge
                    stageKey={application.currentStage.stageKey}
                    stageName={application.currentStage.name}
                  />
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 text-sm text-slate-600">
                  <LocalDate value={application.submittedAt} />
                </td>
                <td className="pr-3 py-3.5 text-right">
                  <Link
                    href={href}
                    aria-label={`View application for ${application.fullName}`}
                    className="inline-flex size-8 items-center justify-center rounded-md text-slate-400 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
