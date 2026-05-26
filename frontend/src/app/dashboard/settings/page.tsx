"use client";

import React, { useState, useEffect, useRef } from "react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { toast } from "sonner";
import {
  Play,
  Settings2,
  Database,
  Loader2,
  CheckCircle2,
  Globe,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { scraperService } from "@/services/scraperService";

type VariantType = "success" | "danger" | "warning" | "idle";

interface StatusItemProps {
  label: string;
  status: string;
  variant: VariantType;
  pulse?: boolean;
  icon: React.ReactNode;
}

export default function ScraperSettings() {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isScraping, setIsScraping] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const checkSystemHealth = async () => {
      try {
        setLoadingCategories(true);
        const data = await scraperService.fetchScraperCategories();
        setCategories(Array.isArray(data) ? data : []);
        setIsBackendOnline(true);
      } catch (error: any) {
        setIsBackendOnline(false);
        toast.error("System Offline", {
          description: error?.response?.data?.message || "Could not reach FastAPI server gateway.",
        });
      } finally {
        setLoadingCategories(false);
      }
    };
    checkSystemHealth();
  }, []);

  const handleRunScraper = async () => {
    if (!selectedCategory) {
      toast.warning("Category Missing", {
        description: "Please pick a job classification domain before firing up the engine.",
      });
      return;
    }

    setIsScraping(true);
    const toastId = toast.loading(`Scraper Initialized: Target set to ${selectedCategory}...`);

    try {
      await scraperService.triggerScraper(selectedCategory);

      const interval = setInterval(async () => {
        try {
          const statusData = await scraperService.getScraperStatus();

          if (!statusData.running) {
            clearInterval(interval);
            setIsScraping(false);
            toast.dismiss(toastId);

            toast.success(`Scraping completed 🎉`, {
              description: `${statusData.total_found} positions analyzed, ${statusData.saved} new assets indexed into the DB.`,
              duration: 5000,
            });
          }
        } catch (pollError) {
          clearInterval(interval);
          setIsScraping(false);
          toast.dismiss(toastId);
          toast.error("Polling Connection Lost");
        }
      }, 3000);

    } catch (err: any) {
      setIsScraping(false);
      toast.dismiss(toastId);
      toast.error("Engine Automation Failure", {
        description: err?.response?.data?.message || err.message,
      });
    }
  };

  return (
    <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
      <Breadcrumb pageName="System Settings" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-stretch">
        
        {/* LEFT CARD: ENGINE CONTROLLER */}
<div className="flex flex-col">
  <div className="flex flex-col h-full rounded-[10px] p-6 bg-white shadow-1 dark:bg-gray-dark border border-stroke dark:border-stroke-dark justify-between">
    
    <div>
      <div className="border-b border-stroke pb-4 dark:border-stroke-dark">
        <h3 className="flex items-center gap-2.5 font-bold text-dark dark:text-white text-lg">
          <Settings2 size={20} className="text-primary animate-spin-slow" />
          Job Scraper Engine
        </h3>
      </div>

      <div className="relative w-full mt-6" ref={dropdownRef}>
        <label className="mb-2.5 block text-sm font-medium text-dark dark:text-white">
          Select Job Category
        </label>

        {loadingCategories ? (
          <div className="flex items-center gap-2 rounded-lg border border-stroke p-3 text-sm italic text-body-color dark:border-stroke-dark dark:bg-dark-2">
            <Loader2 className="animate-spin text-primary" size={16} />
            Synchronizing categories pipeline...
          </div>
        ) : (
          <>
            {/* Elegant Custom Select Anchor */}
            <div
              onClick={() => !isScraping && isBackendOnline && setIsOpen(!isOpen)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg border border-stroke px-4 py-3 bg-white text-dark outline-none cursor-pointer transition-all dark:bg-dark-2 dark:border-stroke-dark dark:text-white",
                isScraping && "opacity-50 cursor-not-allowed bg-gray-2 dark:bg-dark",
                !isBackendOnline && "opacity-60 cursor-not-allowed bg-gray-2 dark:bg-dark",
                isOpen && "border-primary dark:border-primary shadow-sm"
              )}
            >
              <span className={cn(!selectedCategory && "text-slate-400 dark:text-slate-500")}>
                {selectedCategory || "Choose a target category..."}
              </span>
              <ChevronDown size={18} className={cn("text-body-color transition-transform duration-200", isOpen && "rotate-180 text-primary")} />
            </div>

            {/* Panel options portal code (Remains identical as previously configured) */}
            {isOpen && (
              <div className="absolute left-0 z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-stroke bg-white py-1.5 shadow-xl dark:border-stroke-dark dark:bg-dark-2">
                {categories.map((cat) => (
                  <div
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "mx-1 my-0.5 cursor-pointer rounded-md px-3.5 py-2 text-sm text-dark transition-colors hover:bg-gray-2 dark:text-white dark:hover:bg-dark/50",
                      selectedCategory === cat && "bg-primary/10 text-primary font-semibold dark:bg-primary/20 dark:text-primary"
                    )}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>

    {/* ELEGANT ACTION BUTTON WITH PERMANENT LAYOUT VISIBILITY */}
    <div className="mt-8">
      <button
        onClick={handleRunScraper}
        disabled={isScraping || !isBackendOnline}
        className={cn(
          "flex w-full items-center justify-center gap-2.5 rounded-lg p-3.5 font-semibold text-white transition-all duration-300 shadow-md",
          
          // Case 1: Scraping is running - Button turns into a soft, high-end glowing processing bar
          isScraping
            ? "bg-amber-500 shadow-amber-500/20 cursor-wait animate-pulse"
            : 
          // Case 2: System is offline - Disabled Warning Red state
          !isBackendOnline
            ? "bg-red-500/40 border border-red-500/20 cursor-not-allowed text-white/50"
            : 
          // Case 3: Ready state - Elegant Core Brand Premium color
            "bg-primary hover:bg-primary-dark active:scale-[0.98] hover:shadow-lg hover:shadow-primary/20"
        )}
      >
        {isScraping ? (
          <>
            <Loader2 className="animate-spin text-white" size={18} />
            <span className="tracking-wide uppercase text-xs font-bold">
              Streaming Pipeline Active...
            </span>
          </>
        ) : !isBackendOnline ? (
          <>
            <span className="tracking-wide uppercase text-xs font-bold">
              Gateway Connection Offline
            </span>
          </>
        ) : (
          <>
            <Play size={15} fill="currentColor" className="text-white" />
            <span className="tracking-wide text-sm font-medium">
              Launch Scraper Cluster
            </span>
          </>
        )}
      </button>
    </div>

  </div>
</div>

        {/* RIGHT CARD: HEALTH TELEMETRY METRICS */}
        <div className="flex flex-col">
          <div className="flex flex-col h-full rounded-[10px] p-6 bg-white shadow-1 dark:bg-gray-dark border border-stroke dark:border-stroke-dark">
            
            <div className="border-b border-stroke pb-4 dark:border-stroke-dark">
              <h3 className="flex items-center gap-2.5 font-bold text-dark dark:text-white text-lg">
                <Database size={20} className="text-primary" />
                Cluster Telemetry Metrics
              </h3>
            </div>

            <div className="flex flex-col flex-1 justify-between mt-6">
              <div className="flex flex-col gap-3.5">
                <StatusItem
                  icon={<Globe size={16} />}
                  label="Backend Proxy Gateway"
                  status={isBackendOnline ? "Active" : "Offline Connection Failed"}
                  variant={isBackendOnline ? "success" : "danger"}
                />
                <StatusItem
                  icon={<Database size={16} />}
                  label="Relational Index Synced"
                  status={isBackendOnline ? "Operational" : "Pipeline Broken"}
                  variant={isBackendOnline ? "success" : "danger"}
                />
                <StatusItem
                  icon={<Settings2 size={16} />}
                  label="Engine Operational State"
                  status={isScraping ? "Processing Streams" : "Cluster Standby"}
                  variant={isScraping ? "warning" : "idle"}
                  pulse={isScraping}
                />
              </div>

              {/* Premium Processing Live Dashboard Feed overlay */}
              {isScraping && (
                <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4 animate-pulse border-dashed">
                  <div className="flex gap-3 items-center">
                    <CheckCircle2 className="text-primary" size={18} />
                    <p className="text-sm text-body-color dark:text-slate-300">
                      Syncing real-time updates for: <b className="text-dark dark:text-white font-semibold">{selectedCategory}</b>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ================= STATUS METRIC ROW COMPONENT ================= */
function StatusItem({ label, status, variant, pulse, icon }: StatusItemProps) {
  const colors: Record<VariantType, string> = {
    success: "text-green bg-green/10 border border-green/20",
    danger: "text-red bg-red/10 border border-red/20",
    warning: "text-warning bg-warning/10 border border-warning/20",
    idle: "text-primary bg-primary/10 border border-primary/20",
  };

  const dotColors: Record<VariantType, string> = {
    success: "bg-green",
    danger: "bg-red",
    warning: "bg-warning",
    idle: "bg-primary",
  };

  return (
    <div className="flex items-center justify-between rounded-lg border border-stroke p-3.5 dark:border-stroke-dark bg-gray-2/30 dark:bg-dark/40 transition-all hover:bg-gray-2 dark:hover:bg-dark/60">
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-md flex items-center justify-center", colors[variant])}>
          {icon}
        </div>
        <span className="text-sm font-medium text-dark dark:text-slate-300">
          {label}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <span className={cn("h-2 w-2 rounded-full relative flex", dotColors[variant])}>
          {pulse && (
            <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", dotColors[variant])} />
          )}
        </span>
        <span className="text-xs font-bold text-dark dark:text-white uppercase tracking-wider">
          {status}
        </span>
      </div>
    </div>
  );
}