import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { LatestJobsPostingsSkeleton } from "@/components/JobsTables/latest-job-postings/skeleton";
import { JobTableCustom } from "@/components/JobsTables/data-table-custom";  

import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Jobs | NextAdmin",
};

const JobsPage = () => {
  return (
    <>  
      <Breadcrumb pageName="Jobs Listings" />

      <div className="flex flex-col gap-10">
        <Suspense fallback={<LatestJobsPostingsSkeleton />}>
          <JobTableCustom />
        </Suspense>
      </div>
    </>
  );
};

export default JobsPage;
