export function getPageTitle(pathname: string): string {
  if (pathname === "/") {
    return "Dashboard";
  }

  if (pathname === "/applications") {
    return "Applications";
  }

  if (pathname.startsWith("/applications/")) {
    return "Candidate details";
  }

  if (pathname === "/jobs") {
    return "Jobs";
  }

  if (pathname.startsWith("/jobs/")) {
    return "Job details";
  }

  return "Loagma Hire";
}
