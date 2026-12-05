import { Suspense } from "react";
import { ApplicationsInbox } from "@/components/applications/applications-inbox";
import { ApplicationsSkeleton } from "@/components/applications/applications-skeleton";

export default function ApplicationsPage() {
  return (
    <Suspense fallback={<ApplicationsSkeleton />}>
      <ApplicationsInbox />
    </Suspense>
  );
}
