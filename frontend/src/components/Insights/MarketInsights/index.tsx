"use client";

import { TrendingUp, MapPin, Building2, Zap, Play, Search } from "lucide-react";
import Link from "next/link";

interface Props {
  data: any;
}

export default function MarketInsights({ data }: Props) {
  const items = [
    { 
      label: "Top Skill", 
      value: data?.top_categories?.[0]?.name, 
      icon: <TrendingUp size={18} />, 
      colorClass: "text-orange-500 dark:text-orange-400",
      bgClass: "bg-orange-50 dark:bg-orange-500/10 border-orange-100 dark:border-orange-500/20"
    },
    { 
      label: "Top City", 
      value: data?.top_cities?.[0]?.name, 
      icon: <MapPin size={18} />, 
      colorClass: "text-blue-500 dark:text-blue-400",
      bgClass: "bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20"
    },
    { 
      label: "Top Partner", 
      value: data?.top_companies?.[0]?.name, 
      icon: <Building2 size={18} />, 
      colorClass: "text-purple-500 dark:text-purple-400",
      bgClass: "bg-purple-50 dark:bg-purple-500/10 border-purple-100 dark:border-purple-500/20"
    },
    { 
      label: "Hiring Trend", 
      value: "Rising 🔥", 
      icon: <Zap size={18} />, 
      colorClass: "text-emerald-500 dark:text-emerald-400",
      bgClass: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20"
    },
  ];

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
          Market Intelligence
        </h2>
        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)]"></span>
      </div>
      
      <div className="space-y-6 flex-1">

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className={`
                p-4 rounded-xl border transition-all duration-200
                ${item.bgClass}
                hover:-translate-y-1 hover:shadow-lg
                dark:hover:shadow-[0_6px_20px_rgba(0,0,0,0.6)]
              `}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={item.colorClass}>{item.icon}</div>
                <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {item.label}
                </p>
              </div>

              <p className="font-semibold text-gray-800 dark:text-white truncate text-sm sm:text-base">
                {item.value || "Analyzing..."}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="pt-10 border-t border-gray-200 dark:border-white/10">
          <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-3 uppercase tracking-widest">
            Quick Actions
          </p>

          <div className="grid grid-cols-1 gap-4">

            {/* Primary Button */}
            <Link 
              href="/settings" 
              className="
                flex items-center justify-center gap-2 p-3 rounded-xl
                bg-gradient-to-r from-indigo-500 to-purple-600
                text-white font-semibold text-sm
                hover:opacity-90 active:scale-[0.98]
                transition-all shadow-md
              "
            >
              <Play size={16} fill="currentColor" />
              Run Scraper Service
            </Link>

            {/* Secondary */}
            <Link 
              href="/jobs" 
              className="
                flex items-center justify-center gap-2 p-3 rounded-xl
                border border-gray-200 text-gray-700
                hover:bg-gray-50
                
                dark:border-white/10 
                dark:text-gray-200 
                dark:hover:bg-white/5
                
                transition-all font-semibold text-sm
              "
            >
              <Search size={16} />
              Open Job Insights
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}