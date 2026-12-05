"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function getApplicationsHref(pathname: string, params: URLSearchParams) {
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export function ApplicationSearch({
  initialSearch,
}: {
  initialSearch: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  const currentSearch = searchParams.get("search")?.trim() ?? "";
  const [draftSearch, setDraftSearch] = useState(initialSearch);

  useEffect(() => {
    const normalizedSearch = draftSearch.trim();
    if (normalizedSearch === currentSearch) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const params = new URLSearchParams(searchString);
      if (normalizedSearch) {
        params.set("search", normalizedSearch);
      } else {
        params.delete("search");
      }
      params.delete("page");

      const nextHref = getApplicationsHref(pathname, params);
      const currentHref = getApplicationsHref(
        pathname,
        new URLSearchParams(searchString),
      );
      if (nextHref !== currentHref) {
        router.push(nextHref, { scroll: false });
      }
    }, 350);

    return () => window.clearTimeout(timeoutId);
  }, [currentSearch, draftSearch, pathname, router, searchString]);

  return (
    <div className="min-w-0">
      <label
        htmlFor="application-search"
        className="mb-1.5 block text-xs font-medium text-slate-600"
      >
        Candidate search
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
        />
        <input
          id="application-search"
          type="search"
          value={draftSearch}
          onChange={(event) => setDraftSearch(event.target.value)}
          placeholder="Search candidates by name or email..."
          className="h-9 w-full rounded-md border border-input bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>
    </div>
  );
}
