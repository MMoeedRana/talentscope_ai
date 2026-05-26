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
import { 
  Search, 
  ChevronUp, 
  ChevronDown, 
  Loader2, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  ExternalLink, 
  Building2, 
  Globe, 
  Trash2,
  AlertTriangle,
  X
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner"; // Sonner Toast Integration
import {
  fetchJobs,
  getCategories,
  getSources,
  deleteJob,
} from "@/services/jobsService";
import type { Job, JobFilters } from "@/services/jobsService";

const SortIcon = () => (
  <div className="ml-1.5 flex flex-col opacity-40 group-hover:opacity-100 transition-opacity">
    <ChevronUp size={12} className="-mb-1" />
    <ChevronDown size={12} />
  </div>
);

export function JobTableCustom() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSource, setSelectedSource] = useState("");
  
  const [categories, setCategories] = useState<string[]>([]);
  const [sources, setSources] = useState<string[]>([]);

  // Dropdown states
  const [showCatDropdown, setShowCatDropdown] = useState(false);
  const [showSrcDropdown, setShowSrcDropdown] = useState(false);
  const [showPerPageDropdown, setShowPerPageDropdown] = useState(false);

  // Custom Elegant Modal State
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; job: Job | null }>({
    isOpen: false,
    job: null
  });

  const catRef = useRef<HTMLDivElement>(null);
  const srcRef = useRef<HTMLDivElement>(null);
  const perPageRef = useRef<HTMLDivElement>(null);

  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (catRef.current && !catRef.current.contains(event.target as Node)) setShowCatDropdown(false);
      if (srcRef.current && !srcRef.current.contains(event.target as Node)) setShowSrcDropdown(false);
      if (perPageRef.current && !perPageRef.current.contains(event.target as Node)) setShowPerPageDropdown(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [cats, srcs] = await Promise.all([getCategories(), getSources()]);
        setCategories(cats);
        setSources(srcs);
      } catch (error) {
        console.error("Error loading filters:", error);
      }
    };
    loadFilters();
  }, []);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const filters: JobFilters = {
        page,
        per_page: perPage,
        ...(selectedCategory && { category: selectedCategory }),
        ...(selectedSource && { source: selectedSource }),
        ...(searchTerm && { search: searchTerm }),
      };
      const data = await fetchJobs(filters);
      setJobs(data.jobs || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Error loading jobs:", error);
      toast.error("Failed to fetch jobs from cluster.");
    } finally {
      setLoading(false);
    }
  }, [page, perPage, selectedCategory, selectedSource, searchTerm]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleFilterChange = (setter: (val: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  const triggerJobAlert = (job: Job) => {
    setActiveJob(job);
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 4000);
  };

  // Open Elegant Delete Dialog
  const openDeleteModal = (e: React.MouseEvent, job: Job) => {
    e.stopPropagation();
    setDeleteModal({ isOpen: true, job });
  };

  // Process Actual Server Side Deletion with Sonner updates
  const handleConfirmDelete = async () => {
    if (!deleteModal.job) return;
    const { id: jobId, title: jobTitle } = deleteModal.job;
    
    setDeleteModal({ isOpen: false, job: null });
    setDeletingId(jobId);
    
    const toastId = toast.loading(`Deleting entry "${jobTitle}"...`);

    try {
      await deleteJob(jobId);
      
      setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId));
      setTotal((prevTotal) => Math.max(0, prevTotal - 1));
      
      if (activeJob?.id === jobId) {
        setIsVisible(false);
        setActiveJob(null);
      }

      toast.success("Job entry removed permanently.", { id: toastId });
    } catch (error) {
      console.error("Deletion failed:", error);
      toast.error("Could not sync deletion with database.", { id: toastId });
    } finally {
      setDeletingId(null);
    }
  };

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="relative w-full rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card">
      
      {/* --- FLUID ANIMATED INTELLIGENCE CARD --- */}
      <div
        className={cn(
          "fixed bottom-6 z-99999 max-w-sm w-[calc(100%-3rem)] md:max-w-md bg-white/90 dark:bg-dark-2/95 backdrop-blur-md border border-stroke dark:border-dark-3 rounded-xl p-4 shadow-2xl transition-all duration-500 ease-in-out flex flex-col gap-3",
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
                    <span className="truncate max-w-[120px]">{activeJob.company || "N/A"}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe size={13} className="opacity-70" />
                    <span>{activeJob.source}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-stroke dark:border-dark-3 pt-2.5 mt-1">
              <span className="inline-flex items-center rounded-full bg-[#E9F9EF] px-2.5 py-0.5 text-xs font-medium text-[#22AD5C] dark:bg-opacity-10">
                {activeJob.category}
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

      {/* --- ELEGANT GLASSMORPHISM DELETION MODAL --- */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-dark/50 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md scale-95 transform rounded-xl border border-stroke bg-white p-6 shadow-2xl transition-all dark:border-dark-3 dark:bg-dark-2 animate-scaleIn">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red/10 text-red">
                <AlertTriangle size={24} />
              </div>
              <button 
                onClick={() => setDeleteModal({ isOpen: false, job: null })}
                className="rounded-lg p-1.5 text-dark-5 hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-bold text-dark dark:text-white">Delete Job Entry</h3>
              <p className="mt-2 text-sm text-dark-5 dark:text-gray-4 leading-relaxed">
                Are you sure you want to remove <span className="font-semibold text-dark dark:text-white">"{deleteModal.job?.title}"</span>? This action is permanent and cannot be reversed.
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteModal({ isOpen: false, job: null })}
                className="w-full sm:w-auto rounded-lg border border-stroke px-4 py-2 text-sm font-semibold text-dark hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-3 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="w-full sm:w-auto rounded-lg bg-red px-5 py-2 text-sm font-semibold text-white hover:bg-opacity-90 transition-all shadow-md shadow-red/20"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header Section */}
      <div className="flex flex-col gap-5 px-5 py-6 sm:px-7.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex w-full lg:max-w-[480px] items-center">
          <input
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => handleFilterChange(setSearchTerm, e.target.value)}
            className="w-full rounded-md border border-stroke bg-transparent py-2.5 pl-5 pr-12 text-dark outline-none focus:border-primary dark:border-dark-3 dark:text-white"
          />
          <button className="absolute right-0 flex h-full w-12 items-center justify-center rounded-r-md bg-primary text-white hover:bg-opacity-90">
            <Search size={20} />
          </button>
        </div>

        {/* Premium Per Page Component */}
        <div className="flex items-center justify-between sm:justify-end gap-4 text-sm font-medium">
          <div className="relative flex items-center gap-2.5" ref={perPageRef}>
            <span className="text-dark-5 dark:text-gray-4">Per Page:</span>
            <button
              type="button"
              onClick={() => setShowPerPageDropdown(!showPerPageDropdown)}
              className="flex items-center gap-2 rounded-md border border-stroke dark:border-dark-3 px-3 py-1.5 text-sm bg-gray-2 dark:bg-dark-3 text-dark dark:text-white font-semibold transition-all hover:border-primary min-w-[65px] justify-between"
            >
              <span>{perPage}</span>
              <ChevronDown size={14} className={cn("transition-transform duration-200 opacity-70", showPerPageDropdown && "rotate-180 text-primary")} />
            </button>

            {showPerPageDropdown && (
              <div className="absolute right-0 top-full mt-1.5 z-99 w-24 rounded-lg border border-stroke bg-white p-1.5 shadow-xl dark:border-dark-3 dark:bg-dark-2">
                {[10, 20, 50].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setPerPage(option);
                      setPage(1);
                      setShowPerPageDropdown(false);
                    }}
                    className={cn(
                      "w-full text-left rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors",
                      perPage === option
                        ? "bg-primary text-white"
                        : "text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3"
                    )}
                  >
                    {option} Entries
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- FILTER ROW --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 px-5 sm:px-7.5 pb-6">
        <div className="relative w-full" ref={catRef}>
          <button
            type="button"
            onClick={() => { setShowCatDropdown(!showCatDropdown); setShowSrcDropdown(false); }}
            className={cn(
              "flex w-full items-center justify-between rounded-md border border-stroke bg-transparent px-4 py-2.5 text-sm text-dark outline-none dark:border-dark-3 dark:text-white transition-all hover:border-primary text-left bg-white dark:bg-transparent shadow-sm",
              showCatDropdown && "border-primary ring-2 ring-primary/10"
            )}
          >
            <span className={cn("truncate", !selectedCategory && "text-dark-5 opacity-70")}>
              {selectedCategory || "Select Category"}
            </span>
            <ChevronDown size={16} className={cn("transition-transform duration-200 shrink-0 ml-2 opacity-60", showCatDropdown && "rotate-180 text-primary opacity-100")} />
          </button>

          {showCatDropdown && (
            <div className="absolute left-0 mt-1.5 z-99 w-full rounded-lg border border-stroke bg-white p-1.5 shadow-2xl dark:border-dark-3 dark:bg-dark-2 max-h-60 overflow-y-auto custom-scrollbar">
              <button
                type="button"
                onClick={() => { setSelectedCategory(""); setPage(1); setShowCatDropdown(false); }}
                className="w-full text-left rounded-md px-3 py-2 text-xs font-semibold text-primary italic hover:bg-gray-2 dark:hover:bg-dark-3"
              >
                Clear Category Filter
              </button>
              <div className="h-px bg-stroke dark:bg-dark-3 my-1" />
              {categories.length > 0 ? (
                categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { handleFilterChange(setSelectedCategory, c); setShowCatDropdown(false); }}
                    className={cn(
                      "w-full text-left rounded-md px-3 py-2 text-xs font-medium transition-colors truncate",
                      selectedCategory === c
                        ? "bg-primary text-white"
                        : "text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3"
                    )}
                  >
                    {c}
                  </button>
                ))
              ) : (
                <div className="px-3 py-2 text-xs text-dark-5 italic text-center">No Categories available</div>
              )}
            </div>
          )}
        </div>

        <div className="relative w-full" ref={srcRef}>
          <button
            type="button"
            onClick={() => { setShowSrcDropdown(!showSrcDropdown); setShowCatDropdown(false); }}
            className={cn(
              "flex w-full items-center justify-between rounded-md border border-stroke bg-transparent px-4 py-2.5 text-sm text-dark outline-none dark:border-dark-3 dark:text-white transition-all hover:border-primary text-left bg-white dark:bg-transparent shadow-sm",
              showSrcDropdown && "border-primary ring-2 ring-primary/10"
            )}
          >
            <span className={cn("truncate", !selectedSource && "text-dark-5 opacity-70")}>
              {selectedSource || "Select Source"}
            </span>
            <ChevronDown size={16} className={cn("transition-transform duration-200 shrink-0 ml-2 opacity-60", showSrcDropdown && "rotate-180 text-primary opacity-100")} />
          </button>

          {showSrcDropdown && (
            <div className="absolute left-0 mt-1.5 z-99 w-full rounded-lg border border-stroke bg-white p-1.5 shadow-2xl dark:border-dark-3 dark:bg-dark-2 max-h-60 overflow-y-auto custom-scrollbar">
              <button
                type="button"
                onClick={() => { setSelectedSource(""); setPage(1); setShowSrcDropdown(false); }}
                className="w-full text-left rounded-md px-3 py-2 text-xs font-semibold text-primary italic hover:bg-gray-2 dark:hover:bg-dark-3"
              >
                Clear Source Filter
              </button>
              <div className="h-px bg-stroke dark:bg-dark-3 my-1" />
              {sources.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { handleFilterChange(setSelectedSource, s); setShowSrcDropdown(false); }}
                  className={cn(
                    "w-full text-left rounded-md px-3 py-2 text-xs font-medium transition-colors truncate",
                    selectedSource === s
                      ? "bg-primary text-white"
                      : "text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* --- RESPONSIVE CONTAINER (Table on Desktop, Adaptive Cards on Mobile) --- */}
      <div className="w-full">
        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <Table className="w-full">
            <TableHeader className="bg-[#F7F9FC] dark:bg-dark-2">
              <TableRow className="border-y border-stroke dark:border-dark-3">
                <TableHead className="group px-7.5 py-4 text-sm font-semibold text-dark dark:text-white">
                  <div className="flex items-center cursor-pointer">Title <SortIcon /></div>
                </TableHead>
                <TableHead className="group px-4 py-4 text-sm font-semibold text-dark dark:text-white">
                  <div className="flex items-center cursor-pointer">Company <SortIcon /></div>
                </TableHead>
                <TableHead className="group px-4 py-4 text-sm font-semibold text-dark dark:text-white">
                  <div className="flex items-center cursor-pointer">Category <SortIcon /></div>
                </TableHead>
                <TableHead className="group px-4 py-4 text-sm font-semibold text-dark dark:text-white">
                  <div className="flex items-center cursor-pointer">Source <SortIcon /></div>
                </TableHead>
                {/* Fixed structure: Centered and aligned Actions Heading */}
                <TableHead className="px-7.5 py-4 text-sm font-semibold text-dark dark:text-white text-center w-[160px]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5} className="py-20 text-center"><Loader2 className="mx-auto animate-spin text-primary" /></TableCell></TableRow>
              ) : jobs.length > 0 ? (
                jobs.map((job, i) => {
                  const isCurrentlyDeleting = deletingId === job.id;
                  return (
                    <TableRow 
                      key={job.id || i} 
                      className={cn(
                        "border-b border-stroke hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark-3 transition-opacity duration-150",
                        isCurrentlyDeleting && "opacity-40 pointer-events-none"
                      )}
                    >
                      <TableCell className="px-7.5 py-4 font-medium text-dark dark:text-white max-w-[280px] truncate">{job.title}</TableCell>
                      <TableCell className="px-4 py-4 text-dark-5 dark:text-gray-4 max-w-[200px] truncate">{job.company || "N/A"}</TableCell>
                      <TableCell className="px-4 py-4">
                        <span className="inline-block rounded-full bg-[#E9F9EF] px-3 py-1 text-xs font-medium text-[#22AD5C] dark:bg-opacity-10">
                          {job.category}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-dark-5 dark:text-gray-4 font-semibold">{job.source}</TableCell>
                      
                      {/* Flex item centered structure perfectly matched with Actions header */}
                      <TableCell className="px-7.5 py-4">
                        <div className="flex items-center justify-center gap-3">
                          <button 
                            type="button"
                            onClick={() => triggerJobAlert(job)} 
                            className="text-primary hover:underline font-medium text-sm shrink-0"
                          >
                            View Details
                          </button>
                          
                          <button
                            type="button"
                            onClick={(e) => openDeleteModal(e, job)}
                            disabled={isCurrentlyDeleting}
                            className="text-dark-5 hover:text-red transition-colors p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-dark-3 text-gray-500 shrink-0"
                            title="Delete Job Entry"
                          >
                            {isCurrentlyDeleting ? (
                              <Loader2 size={16} className="animate-spin text-red" />
                            ) : (
                              <Trash2 size={16} />
                            )}
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow><TableCell colSpan={5} className="py-10 text-center text-dark-5">No jobs found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Grid Stack View */}
        <div className="block md:hidden px-5 pb-5">
          {loading ? (
            <div className="py-20 text-center"><Loader2 className="mx-auto animate-spin text-primary" /></div>
          ) : jobs.length > 0 ? (
            <div className="flex flex-col gap-4">
              {jobs.map((job, i) => {
                const isCurrentlyDeleting = deletingId === job.id;
                return (
                  <div 
                    key={job.id || i}
                    className={cn(
                      "p-4 rounded-xl border border-stroke dark:border-dark-3 bg-white dark:bg-transparent flex flex-col gap-3 transition-all shadow-sm",
                      isCurrentlyDeleting && "opacity-40 pointer-events-none"
                    )}
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#E9F9EF] px-2.5 py-0.5 text-xs font-medium text-[#22AD5C] dark:bg-opacity-10 mb-1.5">
                        {job.category}
                      </span>
                      <h4 className="text-sm font-bold text-dark dark:text-white leading-snug">{job.title}</h4>
                      <p className="text-xs text-dark-5 dark:text-gray-4 mt-1 flex items-center gap-1">
                        <Building2 size={12} /> {job.company || "N/A"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-stroke dark:border-dark-3 pt-3 mt-1">
                      <span className="text-xs font-semibold text-dark-5 dark:text-gray-4 flex items-center gap-1">
                        <Globe size={12} /> {job.source}
                      </span>
                      
                      <div className="flex items-center gap-4">
                        <button 
                          type="button"
                          onClick={() => triggerJobAlert(job)} 
                          className="text-primary hover:underline font-semibold text-xs"
                        >
                          View Details
                        </button>
                        
                        <button
                          type="button"
                          onClick={(e) => openDeleteModal(e, job)}
                          disabled={isCurrentlyDeleting}
                          className="text-gray-500 hover:text-red p-1"
                        >
                          {isCurrentlyDeleting ? (
                            <Loader2 size={15} className="animate-spin text-red" />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-dark-5">No jobs found.</div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {!loading && total > 0 && (
        <div className="flex flex-col items-center justify-between gap-4 px-5 sm:px-7.5 py-6 sm:py-7 flex-row border-t border-stroke dark:border-dark-3">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex h-9 w-9 items-center justify-center rounded border border-stroke bg-white text-dark hover:border-primary hover:text-primary disabled:opacity-40 dark:border-dark-3 dark:bg-transparent dark:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            
            <div className="flex items-center gap-1.5">
              {[...Array(Math.min(3, totalPages))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded font-medium text-xs sm:text-sm transition-all",
                      page === pageNum 
                        ? "bg-primary text-white" 
                        : "text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3"
                    )}
                  >
                    {pageNum}
                  </button>
                );
              })}
              {totalPages > 3 && <span className="px-1 text-dark-5">...</span>}
            </div>

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex h-9 w-9 items-center justify-center rounded border border-stroke bg-white text-dark hover:border-primary hover:text-primary disabled:opacity-40 dark:border-dark-3 dark:bg-transparent dark:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          
          <p className="text-xs sm:text-sm font-medium text-dark-5 dark:text-gray-4 italic hidden sm:block">
            Showing {page} of {totalPages} pages
          </p>
        </div>
      )}
    </div>
  );
}