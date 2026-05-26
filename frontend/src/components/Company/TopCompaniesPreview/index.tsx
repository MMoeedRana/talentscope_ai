"use client";

import { CompanyData } from "@/services/analyticsService";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function TopCompaniesPreview({ data }: { data: CompanyData[] }) {
  return (
    <div className="
      flex flex-col h-full rounded-2xl p-6
      border border-gray-200 bg-white shadow-md
      
      dark:bg-[#0f172a] 
      dark:border-white/10 
      dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]
    ">
      
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Active Recruiters
        </h2>

        <Link 
          href="/dashboard/jobs" 
          className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-1"
        >
          View Detailed <ChevronRight size={14} />
        </Link>
      </div>

      {/* List */}
      <div className="space-y-2 flex-1">
        {data.slice(0, 5).map((company, i) => (
          <div
            key={i}
            className="
              group flex items-center justify-between p-3 rounded-xl
              border border-transparent
              hover:border-gray-200 hover:bg-gray-50
              
              dark:hover:border-white/10 
              dark:hover:bg-white/5
              
              transition-all duration-200
            "
          >
            <div className="flex items-center gap-3">

              {/* Avatar */}
              <div className="
                flex h-10 w-10 items-center justify-center rounded-lg
                bg-indigo-100 text-indigo-600 font-bold text-sm
                
                dark:bg-indigo-500/20 
                dark:text-indigo-300
              ">
                {company.name ? company.name.substring(0, 2).toUpperCase() : "NA"}
              </div>

              {/* Info */}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">
                  {company.name || "N/A"}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  Verified Employer
                </p>
              </div>
            </div>
            
            {/* Jobs */}
            <span className="text-xs font-semibold text-indigo-500">
              {company.count} Jobs
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-5 flex items-center justify-between opacity-80">
        <p className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
          Live Database Feed
        </p>
        <div className="h-1 w-12 rounded-full bg-gray-200 dark:bg-white/10"></div>
      </div>
    </div>
  );
}