"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { fetchJobs } from "@/services/jobsService";
import type { Job } from "@/services/jobsService";
import { ExternalLink, MapPin, Briefcase, CheckCircle, Building2, Globe, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

export function LatestJobsPostings({ className }: { className?: string }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Compact Animated Intelligence Card States
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Fetch real jobs inside client lifecycle
  useEffect(() => {
    const getLatestJobs = async () => {
      try {
        const data = await fetchJobs({ per_page: 10 });
        setJobs(data?.jobs || []);
      } catch (error) {
        console.error("Error fetching latest jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    getLatestJobs();
  }, []);

  // View Handler for Fly-in Alert Card
  const triggerJobAlert = (job: Job) => {
    setActiveJob(job);
    setIsVisible(true);

    // 4 seconds ke baad smoothly right side se exit ho jaye
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  };

  return (
    <div
      className={cn(
        "relative rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card",
        className,
      )}
    >
      {/* --- FLUID ANIMATED INTELLIGENCE CARD --- */}
      {/* Left side se floating panel push hoga, dynamic analytics key point capture karega */}
      <div
        className={cn(
          "fixed bottom-6 z-99999 max-w-sm w-full md:max-w-md bg-white/95 dark:bg-dark-2/95 backdrop-blur-md border border-stroke dark:border-dark-3 rounded-xl p-4 shadow-2xl transition-all duration-500 ease-in-out flex flex-col gap-3",
          isVisible 
            ? "left-6 opacity-100 translate-x-0" 
            : "left-[-100%] opacity-0 translate-x-[100px]"
        )}
      >
        {activeJob && (
          <>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CheckCircle size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">Job Selected</p>
                <h4 className="text-sm font-bold text-dark dark:text-white truncate mt-0.5">{activeJob.title}</h4>
                
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-xs text-dark-5 dark:text-gray-4">
                  <span className="flex items-center gap-1">
                    <Building2 size={13} className="opacity-70" />
                    <span className="truncate max-w-[120px]">{activeJob.company || "Direct Hiring"}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} className="text-red/80" />
                    <span className="truncate max-w-[100px]">{activeJob.city || activeJob.location || "Pakistan"}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-stroke dark:border-dark-3 pt-2.5 mt-1">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {activeJob.source}
              </span>
              
              {activeJob.url && (
                <a
                  href={activeJob.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Open Platform</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </>
        )}
      </div>

      {/* Header Title Block */}
      <div className="flex items-center justify-between px-7.5 py-6">
        <h2 className="text-body-2xlg font-bold text-dark dark:text-white">
          Latest Job Postings
        </h2>
      </div>

      {/* Data Layout Table View */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-y border-stroke bg-[#F7F9FC] dark:border-dark-3 dark:bg-dark-2 uppercase">
              <TableHead className="px-7.5 py-4 font-bold text-dark dark:text-white">Job Details</TableHead>
              <TableHead className="text-center font-bold text-dark dark:text-white">Location</TableHead>
              <TableHead className="text-center font-bold text-dark dark:text-white">Source</TableHead>
              <TableHead className="text-right px-7.5 font-bold text-dark dark:text-white">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} className="py-20 text-center">
                  <Loader2 className="mx-auto animate-spin text-primary" />
                </TableCell>
              </TableRow>
            ) : jobs.length > 0 ? (
              jobs.map((job, i) => (
                <TableRow
                  key={job.id || i}
                  className="border-b border-stroke text-base font-medium text-dark last:border-b-0 dark:border-dark-3 dark:text-white hover:bg-gray-2 dark:hover:bg-dark-3"
                >
                  <TableCell className="px-7.5 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-primary max-w-[280px] truncate">{job.title}</span>
                      <span className="text-sm text-dark-5 dark:text-gray-4 flex items-center gap-1 mt-0.5">
                        <Briefcase size={14} /> {job.company || "Direct Hiring"}
                      </span>
                    </div>
                  </TableCell>
                  
                  <TableCell className="text-center text-sm">
                    <div className="flex items-center justify-center gap-1">
                      <MapPin size={14} className="text-red" />
                      {job.city || job.location || "Pakistan"}
                    </div>
                  </TableCell>

                  <TableCell className="text-center">
                    <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {job.source}
                    </span>
                  </TableCell>

                  <TableCell className="text-right px-7.5">
                    <button 
                      type="button"
                      onClick={() => triggerJobAlert(job)}
                      className="inline-flex items-center gap-1 text-sm hover:underline text-dark-4 dark:text-dark-6 font-semibold"
                    >
                      View <ExternalLink size={14} />
                    </button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center text-dark-5">
                  No recent job data scraped.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}